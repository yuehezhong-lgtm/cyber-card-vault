param(
  [string]$Sdk = $env:ANDROID_HOME,
  [string]$Jdk = $env:JAVA_HOME,
  [Parameter(Mandatory=$true)][string]$Keystore,
  [string]$Alias = 'cybercardvault',
  [string]$OutputFile = 'Cyber-Card-Vault-Android.apk'
)
$ErrorActionPreference = 'Stop'
if (!$Sdk -or !$Jdk) { throw 'Set ANDROID_HOME and JAVA_HOME or pass -Sdk and -Jdk.' }
if (!$env:VAULT_STORE_PASS) { throw 'Set VAULT_STORE_PASS to the signing keystore password.' }
$project = (Resolve-Path (Join-Path $PSScriptRoot '../..')).Path
$store = (Resolve-Path -LiteralPath $Keystore).Path
$dist = Join-Path $project 'dist'
if (!(Test-Path -LiteralPath (Join-Path $dist 'sw.js'))) { throw 'Run npm run build first.' }
$output = [IO.Path]::GetFullPath($OutputFile)
$stage = Join-Path ([IO.Path]::GetTempPath()) ('ccv-android-' + [guid]::NewGuid().ToString('N'))
$kit = Join-Path $Sdk 'build-tools/34.0.0'
$platform = Join-Path $Sdk 'platforms/android-34/android.jar'
$oldJdk = $env:JAVA_HOME
$oldPath = $env:Path
$env:JAVA_HOME = (Resolve-Path -LiteralPath $Jdk).Path
$env:Path = (Join-Path $env:JAVA_HOME 'bin') + ';' + $env:Path
Add-Type -AssemblyName System.IO.Compression.FileSystem
try {
  foreach ($dir in @('res','classes','dex')) {
    [IO.Directory]::CreateDirectory((Join-Path $stage $dir)) | Out-Null
  }
  $res = Join-Path $stage 'res'
  Get-ChildItem -LiteralPath (Join-Path $PSScriptRoot 'res') | Copy-Item -Destination $res -Recurse
  $icons = Join-Path $res 'mipmap-xxxhdpi'
  [IO.Directory]::CreateDirectory($icons) | Out-Null
  Copy-Item -LiteralPath (Join-Path $dist 'icon-192.png') -Destination (Join-Path $icons 'vault.png')
  $resources = Join-Path $stage 'resources.zip'
  $base = Join-Path $stage 'base.apk'
  & (Join-Path $kit 'aapt2.exe') compile --dir $res -o $resources
  if ($LASTEXITCODE -ne 0) { throw 'Android resource compilation failed.' }
  & (Join-Path $kit 'aapt2.exe') link -I $platform --manifest (Join-Path $PSScriptRoot 'AndroidManifest.xml') -o $base $resources
  if ($LASTEXITCODE -ne 0) { throw 'Android resource packaging failed.' }
  $java = @(Get-ChildItem -LiteralPath (Join-Path $PSScriptRoot 'src') -Recurse -Filter '*.java' | ForEach-Object FullName)
  $classes = Join-Path $stage 'classes'
  $dex = Join-Path $stage 'dex'
  & (Join-Path $Jdk 'bin/javac.exe') -encoding UTF-8 -source 8 -target 8 -Xlint:-options -classpath $platform -d $classes @java
  if ($LASTEXITCODE -ne 0) { throw 'Java compilation failed.' }
  $bytecode = @(Get-ChildItem -LiteralPath $classes -Recurse -Filter '*.class' | ForEach-Object FullName)
  & (Join-Path $kit 'd8.bat') --lib $platform --min-api 28 --output $dex @bytecode
  if ($LASTEXITCODE -ne 0) { throw 'Android bytecode compilation failed.' }
  $archive = [IO.Compression.ZipFile]::Open($base,[IO.Compression.ZipArchiveMode]::Update)
  try {
    # Android AssetManager expects slash-separated ZIP entry names on every build platform.
    foreach ($file in (Get-ChildItem -LiteralPath $dist -Recurse -File)) {
      $name = 'assets/www/' + $file.FullName.Substring($dist.Length + 1).Replace('\','/')
      [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive,$file.FullName,$name) | Out-Null
    }
    foreach ($file in (Get-ChildItem -LiteralPath $dex -Filter '*.dex')) {
      [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive,$file.FullName,$file.Name) | Out-Null
    }
  } finally { $archive.Dispose() }
  $aligned = Join-Path $stage 'aligned.apk'
  & (Join-Path $kit 'zipalign.exe') -f 4 $base $aligned
  if ($LASTEXITCODE -ne 0) { throw 'APK alignment failed.' }
  [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($output)) | Out-Null
  & (Join-Path $kit 'apksigner.bat') sign --ks $store --ks-key-alias $Alias --ks-pass env:VAULT_STORE_PASS --v4-signing-enabled false --out $output $aligned
  if ($LASTEXITCODE -ne 0) { throw 'APK signing failed.' }
  & (Join-Path $kit 'apksigner.bat') verify --verbose $output
  if ($LASTEXITCODE -ne 0) { throw 'APK signature verification failed.' }
  $check = [IO.Compression.ZipFile]::OpenRead($output)
  try {
    foreach ($file in (Get-ChildItem -LiteralPath $dist -Recurse -File)) {
      $name = 'assets/www/' + $file.FullName.Substring($dist.Length + 1).Replace('\','/')
      $entry = $check.GetEntry($name)
      if (!$entry) { throw "AssetManager path missing in signed APK: $name" }
      $stream = $entry.Open()
      try {
        if ((Get-FileHash -InputStream $stream).Hash -ne (Get-FileHash -LiteralPath $file.FullName).Hash) {
          throw "Packaged asset differs: $name"
        }
      } finally { $stream.Dispose() }
    }
  } finally { $check.Dispose() }
  Get-Item -LiteralPath $output | Select-Object FullName, Length
} finally {
  $env:Path = $oldPath
  $env:JAVA_HOME = $oldJdk
  $baseDir = [IO.Path]::GetFullPath([IO.Path]::GetTempPath()).TrimEnd('\') + '\'
  $actual = [IO.Path]::GetFullPath($stage)
  if ($actual.StartsWith($baseDir,[StringComparison]::OrdinalIgnoreCase) -and ([IO.Path]::GetFileName($actual) -match '^ccv-android-[0-9a-f]{32}$') -and (Test-Path -LiteralPath $actual)) {
    Remove-Item -LiteralPath $actual -Recurse -Force
  }
}
