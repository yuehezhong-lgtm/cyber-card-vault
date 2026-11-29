using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

internal sealed class VaultWindow : Form
{
    private const string Host = "vault.example";
    private readonly WebView2 browser = new WebView2();

    internal VaultWindow()
    {
        Text = "Cyber Card Vault · 赛博卡片收藏柜";
        Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        StartPosition = FormStartPosition.CenterScreen;
        Rectangle work = Screen.FromPoint(Cursor.Position).WorkingArea;
        ClientSize = new Size(Math.Min(1340, (int)(work.Width * .9)), Math.Min(870, (int)(work.Height * .87)));
        MinimumSize = new Size(350, 300);
        BackColor = Color.FromArgb(9, 9, 11);
        browser.Dock = DockStyle.Fill;
        browser.DefaultBackgroundColor = BackColor;
        Controls.Add(browser);
        Shown += LoadVault;
    }

    private static bool IsLocal(Uri uri)
    {
        return uri != null && uri.Scheme == "https" && uri.Host == Host && uri.IsDefaultPort;
    }

    private static void OpenLink(string address)
    {
        Uri uri;
        if (!Uri.TryCreate(address, UriKind.Absolute, out uri) ||
            (uri.Scheme != Uri.UriSchemeHttps && uri.Scheme != Uri.UriSchemeHttp)) return;
        try { Process.Start(new ProcessStartInfo(uri.AbsoluteUri) { UseShellExecute = true }); }
        catch (System.ComponentModel.Win32Exception) { }
    }

    private async void LoadVault(object sender, EventArgs e)
    {
        try
        {
            string root = AppDomain.CurrentDomain.BaseDirectory;
            string profile = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "CyberCardVault", "Profile");
            CoreWebView2Environment.SetLoaderDllFolderPath(root);
            var environment = await CoreWebView2Environment.CreateAsync(null, profile);
            if (IsDisposed) return;
            await browser.EnsureCoreWebView2Async(environment);
            if (IsDisposed) return;
            var core = browser.CoreWebView2;
            core.SetVirtualHostNameToFolderMapping(Host, Path.Combine(root, "www"), CoreWebView2HostResourceAccessKind.Deny);
            core.Settings.AreHostObjectsAllowed = false;
            core.Settings.IsWebMessageEnabled = false;
            core.Settings.IsStatusBarEnabled = false;
            core.NavigationStarting += (unused, args) => {
                Uri uri;
                if (Uri.TryCreate(args.Uri, UriKind.Absolute, out uri) && IsLocal(uri)) return;
                args.Cancel = true;
                if (args.IsUserInitiated) OpenLink(args.Uri);
            };
            core.NewWindowRequested += (unused, args) => {
                args.Handled = true;
                if (args.IsUserInitiated) OpenLink(args.Uri);
            };
            core.DocumentTitleChanged += (unused, args) => {
                if (!String.IsNullOrWhiteSpace(core.DocumentTitle)) Text = core.DocumentTitle;
            };
            core.Navigate("https://" + Host + "/index.html");
        }
        catch (Exception ex)
        {
            if (IsDisposed || Disposing) return;
            MessageBox.Show(this, "无法打开收藏柜。请检查 Microsoft Edge WebView2 Runtime。\n" +
                "Check that the Microsoft Edge WebView2 Runtime is installed.\n\n" + ex.Message,
                "Cyber Card Vault", MessageBoxButtons.OK, MessageBoxIcon.Error);
            Close();
        }
    }

    [STAThread] private static void Main()
    {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new VaultWindow());
    }
}

