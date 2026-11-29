param(
  [string]$OutputFile = 'Cyber-Card-Vault-Windows-x64.exe',
  [string]$WebViewSdk = (Join-Path $env:USERPROFILE '.nuget/packages/microsoft.web.webview2/1.0.2903.40')
)
$ErrorActionPreference = 'Stop'
$project = (Resolve-Path (Join-Path $PSScriptRoot '../..')).Path
$dist = Join-Path $project 'dist'
if (!(Test-Path -LiteralPath (Join-Path $dist 'sw.js'))) { throw 'Run npm run build first.' }
$output = [IO.Path]::GetFullPath($OutputFile)
$stage = Join-Path ([IO.Path]::GetTempPath()) ('ccv-win-' + [guid]::NewGuid().ToString('N'))
$payload = Join-Path $stage 'payload'
[IO.Directory]::CreateDirectory($payload) | Out-Null
Add-Type -AssemblyName System.IO.Compression.FileSystem
$csc = Join-Path $env:WINDIR 'Microsoft.NET/Framework64/v4.0.30319/csc.exe'
try {
  $sdk = [IO.Path]::GetFullPath($WebViewSdk)
  if (!(Test-Path -LiteralPath (Join-Path $sdk 'lib/net462/Microsoft.Web.WebView2.Core.dll'))) {
    $package = Join-Path $stage 'webview.zip'
    Invoke-WebRequest -UseBasicParsing 'https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/1.0.2903.40/microsoft.web.webview2.1.0.2903.40.nupkg' -OutFile $package
    $sdk = Join-Path $stage 'sdk'
    [IO.Compression.ZipFile]::ExtractToDirectory($package,$sdk)
  }
  $core = Join-Path $sdk 'lib/net462/Microsoft.Web.WebView2.Core.dll'
  $forms = Join-Path $sdk 'lib/net462/Microsoft.Web.WebView2.WinForms.dll'
  Copy-Item -LiteralPath $core,$forms,(Join-Path $sdk 'runtimes/win-x64/native/WebView2Loader.dll') -Destination $payload
  Copy-Item -LiteralPath (Join-Path $sdk 'LICENSE.txt') -Destination (Join-Path $payload 'WebView2-LICENSE.txt')
  Copy-Item -LiteralPath $dist -Destination (Join-Path $payload 'www') -Recurse
  $options = @('/nologo','/optimize+','/target:winexe','/platform:x64','/codepage:65001',
     "/win32icon:$(Join-Path $PSScriptRoot 'vault.ico')", "/win32manifest:$(Join-Path $PSScriptRoot 'app.manifest')",
     '/r:System.Windows.Forms.dll', '/r:System.Drawing.dll')
  $version = Join-Path $PSScriptRoot 'Version.cs'
  & $csc @options "/r:$core" "/r:$forms" "/out:$(Join-Path $payload 'VaultHost.exe')" $version (Join-Path $PSScriptRoot 'Host.cs')
  if ($LASTEXITCODE -ne 0) { throw 'WebView2 host compiler failed.' }
  $zip = Join-Path $stage 'vault.zip'
  [IO.Compression.ZipFile]::CreateFromDirectory($payload,$zip)
  [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($output)) | Out-Null
  & $csc @options '/r:System.IO.Compression.dll' '/r:System.IO.Compression.FileSystem.dll' "/resource:$zip,vault.package" "/out:$output" $version (Join-Path $PSScriptRoot 'Portable.cs')
  if ($LASTEXITCODE -ne 0) { throw 'Portable launcher compiler failed.' }
  Get-Item -LiteralPath $output | Select-Object FullName, Length
} finally {
  $expected = [IO.Path]::GetFullPath([IO.Path]::GetTempPath()).TrimEnd('\') + '\'
  $actual = [IO.Path]::GetFullPath($stage)
  if ($actual.StartsWith($expected,[StringComparison]::OrdinalIgnoreCase) -and ([IO.Path]::GetFileName($actual) -match '^ccv-win-[0-9a-f]{32}$')) {
    Remove-Item -LiteralPath $actual -Recurse -Force
  }
}

