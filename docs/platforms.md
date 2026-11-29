# 桌面与手机版本 · Platform builds

同一套 React 源码生成 Windows、Android 和移动网页。所有版本的本地存储都保存在设备上。建议在升级前或换设备时，从展柜页脚导出一份收藏码。

## Windows

Windows x64 版双击即可打开。程序把内置卡面与 WebView2 组件解压到 `%LOCALAPPDATA%\CyberCardVault\Runtime`，收藏保存在同一产品目录的 `Profile` 中。以后把新版 EXE 放到别的文件夹，也能打开这份收藏。若系统提示缺少 WebView2，安装微软的 Evergreen Runtime 即可。[Microsoft Edge WebView2](https://developer.microsoft.com/en-us/microsoft-edge/webview2/)

从源码构建需要 Windows、.NET Framework 4.8 和 PowerShell。构建脚本优先使用本机 NuGet 缓存中的 WebView2 SDK 1.0.2903.40，缺少时从 NuGet 获取。原生壳只在本机打开随包附带的网页资源。

```powershell
npm ci
npm run build
./native/windows/build.ps1 -OutputFile ./Cyber-Card-Vault-Windows-x64.exe
```

## Android

安装发布 APK，系统要求时可为用来打开安装包的文件管理器允许「安装未知应用」。支持 Android 9 或更新系统，网页渲染依赖设备的 Android System WebView。程序从 APK 读取卡面，无需联网权限。传感器只在你开启陀螺仪且应用位于前台时订阅。系统返回手势会先关闭打开的弹层，再返回上一页。

从源码构建需要 Windows PowerShell、JDK 17、Android SDK Platform 34 和 Build Tools 34.0.0。设置 `JAVA_HOME` 和 `ANDROID_HOME` 后，使用自己的 PKCS12 签名密钥。下面两条签名命令读取当前终端中的 `VAULT_STORE_PASS` 环境变量。为同一应用发布后续可覆盖安装的版本时，请保留相同的密钥并提高 `AndroidManifest.xml` 中的版本号。请在源码仓库外保存签名材料。

```powershell
npm ci
npm run build
# Create the key once. Supply VAULT_STORE_PASS privately in your environment.
keytool -genkeypair -storetype PKCS12 -keystore ../vault-release.p12 -storepass:env VAULT_STORE_PASS -keypass:env VAULT_STORE_PASS -alias cybercardvault -keyalg RSA -keysize 3072 -validity 10000 -dname "CN=Cyber Card Vault"
./native/android/build.ps1 -Keystore ../vault-release.p12 -OutputFile ./Cyber-Card-Vault-Android.apk
```

## iPhone / iPad

1. 在 Safari 打开[网页版收藏柜](https://yuehezhong-lgtm.github.io/cyber-card-vault/)。
2. 点分享按钮，选择「添加到主屏幕」。如果系统显示「作为网页 App 打开」，开启它，再点「添加」。[Apple 使用手册](https://support.apple.com/zh-cn/guide/iphone/iphea86e5236/ios)
3. 从主屏幕打开一次，等展柜和卡面载入后即可离线使用。进入赏卡，点击「开启陀螺仪」时允许 Safari 访问运动与方向。拖动卡面也能观察所有材质。

项目的 GitHub Pages 从 `gh-pages` 分支根目录发布。更新网页版时，将新版 PWA 压缩包里的文件放入该目录，保留 `.nojekyll` 并推送。自行部署也可以运行 `npm ci` 和 `npm run build`，把 `dist/` 里的文件上传到自己的 HTTPS 站点，保留相对路径。

新版上传到相同网址后，再次联网打开即可更新离线缓存；收藏位于独立的 localStorage，以该网址为准。在旧版桌面文件中打开原来的 `dist/index.html`，页脚「迁移收藏」可以把原有记录复制到新设备。

## English

- **Windows** bundles the site inside an x64 executable. Run the Windows command above after a web build. The app keeps a stable WebView2 profile across executable names and versions.
- **Android** bundles all web assets under a local HTTPS origin inside the APK. The release needs no Internet permission. Build on Windows with JDK 17 and Android SDK Platform/Build Tools 34; supply your own keystore and `VAULT_STORE_PASS`. Preserve the same private signing key for future updates.
- **iOS** supports a home-screen web app. Open the [live cabinet](https://yuehezhong-lgtm.github.io/cyber-card-vault/) in Safari, choose Share → Add to Home Screen and open it once online for offline play. To host your own copy, serve the PWA archive contents or `dist/` over HTTPS. [Apple iPhone User Guide](https://support.apple.com/guide/iphone/iphea86e5236/ios)
- **Transfer a previous collection** using the cabinet footer of the original entry point. Paste its collection code into the new app, preview it and confirm. The clipboard transfer works without an account or cloud storage.

