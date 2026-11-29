using System;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Security.Cryptography;
using System.Windows.Forms;

internal static class Portable
{
    // Different builds can coexist; the host keeps its collection in a separate, stable profile.
    [STAThread] private static void Main()
    {
        try
        {
            string cache = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "CyberCardVault", "Runtime");
            Directory.CreateDirectory(cache);
            using (var data = Assembly.GetExecutingAssembly().GetManifestResourceStream("vault.package"))
            using (var sha = SHA256.Create())
            {
                string revision = BitConverter.ToString(sha.ComputeHash(data)).Replace("-", "").Substring(0, 24);
                string installed = Path.Combine(cache, revision);
                if (!File.Exists(Path.Combine(installed, "VaultHost.exe")))
                {
                    string temp = Path.Combine(cache, Guid.NewGuid().ToString("N"));
                    Directory.CreateDirectory(temp);
                    try
                    {
                        data.Position = 0;
                        using (var zip = new ZipArchive(data, ZipArchiveMode.Read, true)) zip.ExtractToDirectory(temp);
                        try { Directory.Move(temp, installed); }
                        catch (IOException) { if (!File.Exists(Path.Combine(installed, "VaultHost.exe"))) throw; }
                    }
                    finally { if (Directory.Exists(temp)) Directory.Delete(temp, true); }
                }
                Process.Start(new ProcessStartInfo(Path.Combine(installed, "VaultHost.exe")) {
                    WorkingDirectory = installed, UseShellExecute = false
                });
            }
        }
        catch (Exception ex)
        {
            MessageBox.Show("无法启动收藏柜 · Could not launch Cyber Card Vault\n\n" + ex.Message,
                "Cyber Card Vault", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }
}

