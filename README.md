# 自动扫码助手 · Auto QR Assistant（AQR）

在电脑上操作手机 App，登录电脑客户端或网页时，由手机 App 自动扫码。

Windows 桌面版可通过 USB 操作安卓、兼容鸿蒙和 iPhone。电脑相机扫码登录适用于兼容的安卓手机。

<p align="center">
  <a href="https://joinwell52-ai.github.io/AQR-D/film.html#demo"><img src="assets/aqr-film.jpg" width="560" alt="自动扫码助手《又要扫码？》 (0:20)"></a><br>
  <strong><a href="https://joinwell52-ai.github.io/AQR-D/film.html#demo">▶ 自动扫码助手《又要扫码？》 · 0:20</a></strong><br>
  <small>普通话对白 · 中英双语字幕 · 模拟登录场景</small>
</p>

**0.2.28 新增鸿蒙 HDC 安装引导。** 从华为下载 Windows 命令行工具 ZIP 后，AQR 可以直接导入所需文件。 `harmony_phone` 可以通过 HDC 在聊天里打开 App、读取控件、截图、点击和滑动。已在 Mate 60 Pro 实测。仅使用 MCP 时，无需安装 Windows EXE，也无需在手机安装 AQR。

[![Windows x64 下载](https://img.shields.io/badge/Windows-x64-086d69?labelColor=18353a)](https://github.com/joinwell52-AI/AQR-D/releases/tag/v0.2.28)
[![npm 版本](assets/npm-version.svg)](https://www.npmjs.com/package/aqr-mcp)
[![官方 MCP Registry](https://img.shields.io/badge/MCP%20Registry-listed-086d69?labelColor=18353a)](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.joinwell52-AI%2Faqr/versions/latest)

[![npm 最近 30 天下载量](assets/npm-downloads.svg)](https://www.npmjs.com/package/aqr-mcp)
[![Windows EXE 累计下载量](assets/windows-exe-downloads.svg)](https://github.com/joinwell52-AI/AQR-D/releases)

npm 显示最近 30 天下载次数，Windows EXE 显示 GitHub 历次公开发行的安装包累计下载次数。徽章每日更新。

[中文](#中文) · [English](#english) · [哪里可以找到 AQR](#哪里可以找到-aqr) · [Where to find AQR](#where-to-find-aqr) · [中文配音演示](https://joinwell52-ai.github.io/AQR-D/) · [English demo](https://joinwell52-ai.github.io/AQR-D/en/) · [使用反馈 / Feedback](https://joinwell52-ai.github.io/AQR-D/#feedback)

![AQR 产品示意图 / Android apps on Windows over USB, no emulator](assets/aqr-windows-usb-banner.png)

## 中文

### 下载和安装

AQR 当前版本的 Windows 安装版（EXE）和本机 MCP 版均可免费下载和使用。后续版本及新增功能的定价，以对应的发布说明为准。

| 版本 | 下载 | 怎么用 |
| --- | --- | --- |
| Windows 安装版 | [AQR-Setup-x64.exe](https://github.com/joinwell52-AI/AQR-D/releases/download/v0.2.28/AQR-Setup-x64.exe) | 可选简体中文或 English、自定义安装目录，并选择创建桌面和开始菜单快捷方式。安装包已包含 Node.js。 |
| 本机 MCP 版 | [GitHub 安装包 0.2.28](https://github.com/joinwell52-AI/AQR-D/releases/download/v0.2.28/aqr-mcp-0.2.28.tgz) · [npm 0.2.28](https://www.npmjs.com/package/aqr-mcp) | 安装后接到支持本机 stdio MCP 的客户端，在聊天里操作。 |

当前为 **Windows x64 0.2.28 预览版**。默认安装到 `%LOCALAPPDATA%\Programs\AQR\0.2.28`。安装目录的 `README.md` 是双语桌面使用指南。要卸载，请在 Windows「设置 → 应用」或「控制面板 → 程序和功能」中找到「自动扫码助手 (AQR)」。可在发布页核对未签名安装包的 SHA-256。[安装器发布页](https://github.com/joinwell52-AI/AQR-D/releases/tag/v0.2.28)

### 哪里可以找到 AQR

- **正式下载** — Windows EXE 和 MCP 运行包均在 [AQR-D v0.2.28 发布页](https://github.com/joinwell52-AI/AQR-D/releases/tag/v0.2.28)。
- **npm 与官方登记** — [npm · aqr-mcp](https://www.npmjs.com/package/aqr-mcp) · [官方 MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.joinwell52-AI%2Faqr/versions/latest)。
- **中文 MCP 目录** — [AgentHub](https://myagenthub.cn/p/io.github.joinwell52-AI/aqr) · [金大哥](https://www.jindage.com/mcp/auto-qr-assistant-aqr)。
- **其他 MCP 目录** — [mcp.tc](https://mcp.tc/i/auto-qr-assistant-aqr) · [AllMCPs](https://allmcps.com/mcp/auto-qr-assistant-aqr) · [Serverdex](https://serverdex.io/server/io-github-joinwell52-ai-aqr) · [MCPServers.org](https://mcpservers.org/servers/joinwell52-ai/aqr-d) · [MCP Server Hub](https://mcpserver.dev/s/aqr-auto-qr-assistant_mxr0mmq) · [LobeHub](https://lobehub.com/zh/mcp/joinwell52-ai-aqr-d)。
- **GitHub 社区收录** — [TensorBlock MCP Index 条目](https://github.com/TensorBlock/awesome-mcp-servers/blob/main/docs/developer-productivity--utilities.md) · [收录 PR #7183（已合并）](https://github.com/TensorBlock/awesome-mcp-servers/pull/7183) · [v0.2.24 更新 PR #8666（已合并）](https://github.com/TensorBlock/awesome-mcp-servers/pull/8666) · [v0.2.27 更新 PR #9092（待审核）](https://github.com/TensorBlock/awesome-mcp-servers/pull/9092).
- **目录更正记录** — AQR 的反馈帮助 AllMCPs 修正了本机 MCP 条目被当作远程端点的问题。[AllMCPs PR #203（已合并）](https://github.com/Jackalope-Dev/all-mcps/pull/203)

目录可能保留较早版本的安装说明。AQR MCP 在 Windows x64 本机通过 stdio 运行。

### Windows 桌面版怎么操作

连接安卓手机时，用 USB 数据线连接电脑，在手机的 USB 用途中选择「文件传输」。在「关于手机」中连续点击版本号开启开发者模式，再进入「开发者选项」打开「USB 调试」。手机弹出授权时点「允许」，再回到 AQR 点「刷新设备」。首次使用默认配置时，AQR 会下载并校验 USB 工具。

#### 1. 主界面

![AQR 桌面主界面，使用演示设备和应用列表](assets/desktop-home-zh.png)

图中使用演示设备和应用列表。

- **右上角「刷新设备」** 重新查找当前 USB 手机。换手机后也用这个按钮。界面语言可切换中文和 English。
- **右上角「使用反馈」** 在浏览器打开表单，写完点击「提交」，无需登录 GitHub。[使用反馈](https://joinwell52-ai.github.io/AQR-D/#feedback)
- **左侧「手机应用」** 可按名称或包名搜索。以微信为例，搜索「微信」，点旁边的「打开」，即可在独立窗口用电脑鼠标和键盘操作。已打开的窗口在右侧列出，可从那里关闭。
- **右侧「电脑模式」** 用于把电脑二维码送到目标 App 的「扫一扫」。右侧同时提供手机连接说明。

#### 2. 手机应用独立窗口

在「手机应用」里点「打开」后，Windows 会显示标题为「AQR · 应用名」的独立窗口。可在窗口里点按、滚动或输入。用完后关闭该窗口，或在主界面右侧的已打开窗口列表点「关闭」。

#### 3. 用电脑模式扫码登录微信

![电脑模式选择微信、窗口截图和演示二维码](assets/desktop-computer-mode-zh.png)

1. 打开 Windows 微信。如果只显示旧账号的登录按钮，点「切换账号」显示当前登录二维码。点击 AQR 的「电脑模式」，选择手机应用「微信」。
2. 画面来源选「电脑窗口截图」，在「选取窗口」中选中 Windows 微信并点「选取」。在预览里框住登录二维码，保留四周白边。也可用 `Win+Shift+S` 截图，在对话框内用 `Ctrl+V` 粘贴，或选「本地图片」。这些方式均无需 OBS。上图的二维码仅用于演示框选。
3. 点击「打开应用」，在手机微信独立窗口点「＋ → 扫一扫」。若出现登录确认，核对本次登录并确认。Windows 微信显示会话列表后，点击「关闭电脑模式」释放相机会话。

#### iPhone 连接和投屏


1. 用 USB 连接 iPhone，在手机上确认「信任此电脑」并开启「开发者模式」。在 AQR 点「刷新设备」，选中 iPhone。
2. 首次使用从 AQR 打开「iPhone 安装向导」。向导会准备 Windows 组件并引导安装 WebDriverAgent（WDA）。按提示完成 Apple 账户验证和 iPhone 上的信任确认。换手机或签名到期后，可再次打开向导。
3. 在应用列表点「打开」。独立预览显示这台 iPhone 当前的前台画面，可点按、滑动和输入，也可切换后台 App。连接多台手机时，可切换设备或并排显示它们当前的画面。

| 投屏方式 | 要求 |
| --- | --- |
| WDA 兼容 | AQR 要求 iOS 17.4.1 或以上，并已安装有效签名的 WDA。 |
| 原生投屏 | AQR 在 iOS 27 或以上提供此选项。首次使用通过向导准备原生组件，实际可用性以设备检测为准。 |

iPhone 支持 USB 投屏和操作。电脑相机扫码登录目前仅支持兼容的安卓设备。iPad 暂未适配。

### 本机 MCP

官方 MCP Registry 已登记 `io.github.joinwell52-AI/aqr`。该条目指向 npm 上的本机 stdio 服务。 [查看官方登记](https://registry.modelcontextprotocol.io/?q=io.github.joinwell52-AI%2Faqr)

需要 Windows x64 和带 npm 的 Node.js 24 或更高版本。在 PowerShell 通过 npm 安装并核对版本。也可以下载上面的 GitHub 运行包进行本地安装。

```powershell
npm install --global aqr-mcp@0.2.28
aqr-mcp --version
```

想报告问题或提建议时，在聊天中说「AQR 怎么提交反馈？」或调用 `android_qr_probe({"help":"feedback"})` 获取表单链接。[使用反馈](https://joinwell52-ai.github.io/AQR-D/#feedback)

将以下配置加入支持本机 stdio 的 MCP 客户端。以 Codex 的 TOML 配置为例，先运行 `npm root --global`，再把输出目录填进 `args` 中的路径。

```toml
[mcp_servers.aqr]
command = "node"
args = ["C:/path/to/node_modules/aqr-mcp/bin/launcher.mjs"]
```

#### 从自建插件市场安装

AQR 也可从本仓库的插件市场安装。仍需使用 Windows x64 和带 npm 的 Node.js 24 或更新版本。

首次使用时，先在 PowerShell 运行 `npx.cmd --yes aqr-mcp@0.2.28 --version`，等终端显示 `0.2.28` 后再启动宿主。首次启动 MCP 时还需下载 USB 工具。若宿主连接超时，可从同一个 npm 包运行 aqr-mcp --desktop 完成初始化，再重启宿主。

| 宿主 | 添加市场 | 安装 AQR |
| --- | --- | --- |
| Codex | `codex plugin marketplace add joinwell52-AI/AQR-D` | `codex plugin add aqr@aqr-tools` |
| Claude Code | `claude plugin marketplace add joinwell52-AI/AQR-D` | `claude plugin install aqr@aqr-tools` |

已在同一个宿主手动配置过 AQR 的用户，可选用一种安装方式，避免加载重复的工具。

#### MCP 工具

| MCP 工具 | 用途 |
| --- | --- |
| `android_qr_open_desktop` | 打开自动扫码助手主界面，或切回已打开的窗口。 |
| `android_qr_probe` | 检测 USB 手机和电脑相机。也可查询本机已保存的方案或双语帮助。 |
| `android_qr_start` | 创建任务或分步执行。可打开手机 App、点按、送码以及保存已验证的方案。 |
| `android_qr_login` | 为已配置的流程自动取码、扫码、确认并核对电脑端结果。Windows 微信需先配置登录后的验证控件。 |
| `android_qr_status` | 查看实时窗口截图、执行进度和登录回执。 |
| `android_qr_query_violations` | 读取交管 12123 App 的可选单位或指定单位的未处理违法列表。 |
| `ios_phone` | 完成 WDA 向导后可用。通过 USB 打开 iPhone App、读控件、截图、点按、滑动和输入。 |
| `harmony_phone` | 通过 Windows HDC 连接原生鸿蒙。可打开 App、读控件、截图、点按和滑动。 |

鸿蒙用户可以在聊天里说「用 AQR 打开鸿蒙上的设置」。Windows 需要有可用的 HDC，手机需要允许 USB 调试。缺少 HDC 时，打开 AQR 主界面的「鸿蒙 HDC 安装向导」。仅用 MCP 时，调用 `harmony_phone` 的 `setup` 获取下载指引，再用 `archive` 传入官方 ZIP 的绝对路径。[华为 HDC 指引](https://developer.huawei.com/consumer/en/doc/harmonyos-guides/hdc/)

可以在聊天里说「打开自动扫码助手主界面」「用 AQR 打开手机微信」或「用 AQR 登录电脑微信，看到会话列表后告诉我」。首次登录时提供 Windows 微信的 EXE 路径，宿主可通过 `android_qr_start` 分步执行。配置好微信的登录成功控件后，可改用 `android_qr_login`。只通过 MCP 执行任务时，AQR 桌面主界面可以保持关闭。 [微信 MCP 调用示例](https://www.npmjs.com/package/aqr-mcp)

MCP 在后台检查 npm，并核对官方 GitHub 发布包的摘要。通过自检后，下次启动才启用新版本。现有任务继续执行。向启动参数追加 `--no-update` 可关闭自动更新并使用原安装版本。

### 兼容性和常见问题

| 功能 | 安卓 | 原生鸿蒙 |
| --- | --- | --- |
| 投屏与操作 | 需要 ADB 和已授权的 USB 调试。支持打开 App、主屏投屏、鼠标和键盘操作，兼容的 App 可独立开窗。已在 Android 10 实测主屏投屏。 | 需要 Windows HDC 和手机 USB 调试。桌面可预览主屏、点击和滑动。MCP 可直接打开 App、读取控件和截图。 |
| 电脑相机（扫码） | 需要 Android 16 或更高版本、可用的系统虚拟相机和已有的系统应用串流关联。 | 暂不支持。 |

- **找不到手机。** 安卓或兼容鸿蒙检查 USB 文件传输和调试授权。iPhone 检查数据线和「信任此电脑」，然后在 AQR 刷新设备。
- **HarmonyOS 4.2.0。** 提供 ADB 的机型可使用安卓连接方式。已在一台华为真机上验证 USB 连接、应用列表和图标。
- **需要装手机 APK 吗？** 普通 App 窗口和电脑模式无需在手机安装 AQR APK。
- **扫码后怎样确认？** 以电脑端的结果为准。微信示例以 Windows 微信出现会话列表为验收标志。

## English

Use Android, compatible HarmonyOS devices, and iPhone apps on Windows over USB. PC Mode sends a desktop sign-in QR image to an app on a compatible Android device for scanning.

<p align="center">
  <a href="https://joinwell52-ai.github.io/AQR-D/en/film.html#demo"><img src="assets/aqr-film.jpg" width="560" alt="Auto QR Assistant — Scan Again? (0:20)"></a><br>
  <strong><a href="https://joinwell52-ai.github.io/AQR-D/en/film.html#demo">▶ Auto QR Assistant · Scan Again? · 0:20</a></strong><br>
  <small>Mandarin dialogue · Chinese and English subtitles · Simulated sign-in</small>
</p>

**0.2.28 adds guided HarmonyOS HDC setup.** AQR imports the files it needs from Huawei’s Windows Command Line Tools ZIP. `harmony_phone` opens apps, reads controls, captures screenshots, taps, and swipes over HDC. Tested on the Mate 60 Pro. MCP-only users can use it without the Windows EXE or a phone app.

### Download and install

The current version of AQR is free to download and use, including the Windows installer (EXE) and the local MCP edition. Pricing for future versions and new features will be stated in the corresponding release notes.

| Edition | Download | How to use it |
| --- | --- | --- |
| Windows installer | [AQR-Setup-x64.exe](https://github.com/joinwell52-AI/AQR-D/releases/download/v0.2.28/AQR-Setup-x64.exe) | Choose Simplified Chinese or English, set the installation folder, and select desktop and Start menu shortcuts. Node.js is included. |
| Local MCP | [GitHub package 0.2.28](https://github.com/joinwell52-AI/AQR-D/releases/download/v0.2.28/aqr-mcp-0.2.28.tgz) · [npm 0.2.28](https://www.npmjs.com/package/aqr-mcp) | Connect a client that supports local stdio MCP and control AQR from chat. |

The current **Windows x64 preview is 0.2.28**. The default installation folder is `%LOCALAPPDATA%\Programs\AQR\0.2.28`. It includes a bilingual desktop guide in `README.md`. To uninstall, find **Auto QR Assistant (AQR)** in Windows Settings under **Apps** or in Control Panel under **Programs and Features**. The release page lists the unsigned installer’s SHA-256 checksum. [Installer release page](https://github.com/joinwell52-AI/AQR-D/releases/tag/v0.2.28)

### Where to find AQR

- **Official downloads** — Find the Windows installer and local MCP package in [AQR-D v0.2.28 Releases](https://github.com/joinwell52-AI/AQR-D/releases/tag/v0.2.28).
- **npm and official registry** — [aqr-mcp on npm](https://www.npmjs.com/package/aqr-mcp) · [Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.joinwell52-AI%2Faqr/versions/latest).
- **Chinese-language MCP directories** — [AgentHub](https://myagenthub.cn/p/io.github.joinwell52-AI/aqr) · [JinDaGe](https://www.jindage.com/mcp/auto-qr-assistant-aqr).
- **Other MCP directories** — [mcp.tc](https://mcp.tc/i/auto-qr-assistant-aqr) · [AllMCPs](https://allmcps.com/mcp/auto-qr-assistant-aqr) · [Serverdex](https://serverdex.io/server/io-github-joinwell52-ai-aqr) · [MCPServers.org](https://mcpservers.org/servers/joinwell52-ai/aqr-d) · [MCP Server Hub](https://mcpserver.dev/s/aqr-auto-qr-assistant_mxr0mmq) · [LobeHub](https://lobehub.com/mcp/joinwell52-ai-aqr-d).
- **GitHub community listings** — [TensorBlock MCP Index entry](https://github.com/TensorBlock/awesome-mcp-servers/blob/main/docs/developer-productivity--utilities.md) · [Listing PR #7183 (merged)](https://github.com/TensorBlock/awesome-mcp-servers/pull/7183) · [v0.2.24 update PR #8666 (merged)](https://github.com/TensorBlock/awesome-mcp-servers/pull/8666) · [v0.2.27 update PR #9092 (open)](https://github.com/TensorBlock/awesome-mcp-servers/pull/9092).
- **Directory correction** — An AQR report helped AllMCPs fix a bug that treated local MCP listings as remote endpoints. [AllMCPs PR #203 (merged)](https://github.com/Jackalope-Dev/all-mcps/pull/203)

Directories may show setup instructions for older releases. AQR MCP runs locally over stdio on Windows x64.

### Using the Windows desktop app

For Android, connect the phone with a USB data cable and select **File transfer** in the phone’s USB options. In **About phone**, tap **Build number** repeatedly to enable developer mode. Then turn on **USB debugging** in **Developer options**, tap **Allow** if prompted, and select **Refresh device** in AQR. On first use with the default configuration, AQR downloads and verifies its USB tools.

1. **Main window.** Select **Refresh device** to detect the current USB phone. Search for WeChat and click **Open** to use it in a separate window. The right panel lists open windows and contains the connection guide.
2. **PC Mode.** Display the sign-in QR code in WeChat for Windows. Choose **Switch account** if only the previous account’s sign-in button is visible. In AQR, open **Computer mode**, select WeChat as the phone app, capture the Windows WeChat window, and crop to the QR code with its white margin. You can also capture with `Win+Shift+S` and paste with `Ctrl+V`, or select a local image. These options work without OBS.
3. **Scan.** Click **Open app** and select **+ → Scan** in the phone’s WeChat window. Review and confirm any sign-in prompt. Once the chat list appears in WeChat for Windows, select **Close PC Mode**.

Select **Feedback** in the upper-right corner to open the form in your browser. Write your feedback and select **Submit**. [Send feedback](https://joinwell52-ai.github.io/AQR-D/#feedback)

#### iPhone setup and mirroring

1. Connect the iPhone with a USB data cable. Tap **Trust This Computer** on the phone and enable **Developer Mode**. In AQR, refresh devices and select the iPhone.
2. On first use, open **iPhone Setup** in AQR. The wizard prepares the Windows components and guides you through installing WebDriverAgent (WDA). Complete any Apple account verification and iPhone trust prompts. Run the wizard again for a different phone or when the signature expires.
3. Select **Open** next to an app. The separate preview shows the iPhone’s current foreground screen. You can tap, swipe, type, and switch to a running app. With multiple USB phones connected, switch devices or view their current screens side by side.

| Mirroring mode | Requirements |
| --- | --- |
| WDA compatibility | AQR requires iOS 17.4.1 or later and a correctly signed WDA installation. |
| Native mirroring | AQR offers this option on iOS 27 or later. Use the wizard to prepare the native components. Availability depends on the device check. |

iPhone supports USB mirroring and control. PC Mode QR sign-in currently requires a compatible Android device. iPad support has yet to be added.

### Local MCP setup

The official MCP Registry lists `io.github.joinwell52-AI/aqr` and links it to the local stdio service on npm. [Registry entry](https://registry.modelcontextprotocol.io/?q=io.github.joinwell52-AI%2Faqr)

MCP requires Windows x64 and Node.js 24 or later with npm. Install from npm in PowerShell and check the version. The GitHub archive above can also be installed from its download directory.

```powershell
npm install --global aqr-mcp@0.2.28
aqr-mcp --version
```

For a Codex TOML configuration example, see the Chinese setup above. The launcher is `aqr-mcp/bin/launcher.mjs` under the directory returned by `npm root --global`.

To report a problem or suggest an improvement, ask “How do I send feedback about AQR?” or call `android_qr_probe({"help":"feedback","language":"en"})`. [Send feedback](https://joinwell52-ai.github.io/AQR-D/#feedback)

#### Install from the AQR plugin marketplace

You can also install AQR from this repository's plugin marketplace. It requires Windows x64 and Node.js 24 or later with npm.

Before the first run, run `npx.cmd --yes aqr-mcp@0.2.28 --version` in PowerShell and wait for `0.2.28` before starting the host. The MCP server also downloads the USB tools on its first launch. If the host times out, run aqr-mcp --desktop from the same npm package to complete setup and restart the host.

| Host | Add the marketplace | Install AQR |
| --- | --- | --- |
| Codex | `codex plugin marketplace add joinwell52-AI/AQR-D` | `codex plugin add aqr@aqr-tools` |
| Claude Code | `claude plugin marketplace add joinwell52-AI/AQR-D` | `claude plugin install aqr@aqr-tools` |

Use one installation method per host to avoid loading duplicate AQR tools.

#### MCP tools

| MCP tool | Purpose |
| --- | --- |
| `android_qr_open_desktop` | Open the Auto QR Assistant main window or switch to it. |
| `android_qr_probe` | Detect the USB phone and PC camera, or retrieve saved plans and bilingual help. |
| `android_qr_start` | Create a task or run individual actions such as opening an app, clicking, feeding a code, or saving a verified plan. |
| `android_qr_login` | Capture a code, scan it, confirm the sign-in, and verify the PC result for configured flows. WeChat for Windows needs a configured signed-in control. |
| `android_qr_status` | Get a current window screenshot, progress, or a sign-in receipt. |
| `android_qr_query_violations` | Read the company options or the pending violations list for a selected company in the 12123 app. |
| `ios_phone` | Available after WDA setup. Open iPhone apps over USB, read controls, take screenshots, tap, swipe, and type. |
| `harmony_phone` | Connect a native HarmonyOS phone via Windows HDC. Open apps, read controls, capture the screen, tap, and swipe. |

In chat, try “Use AQR to open Settings on my HarmonyOS phone.” Install or reuse HDC on Windows and authorize USB debugging on the phone. Use the desktop HarmonyOS HDC setup guide, or call `harmony_phone` with `setup` for download instructions and pass the official ZIP’s absolute path as `archive`. [Huawei HDC guide](https://developer.huawei.com/consumer/en/doc/harmonyos-guides/hdc/)

Try “Open the Auto QR Assistant main window,” “Open WeChat on my phone with AQR,” or “Use AQR to sign in to WeChat for Windows and tell me when the chat list appears.” For initial setup, provide the Windows WeChat EXE path so the host can run the steps through `android_qr_start`. Once the signed-in control has been configured, use `android_qr_login`. The main desktop window can stay closed during a chat-driven task. [WeChat MCP example](https://www.npmjs.com/package/aqr-mcp)

MCP checks npm for updates in the background and cross-checks the archive against the official GitHub release. A verified update takes effect at the next start. Running tasks continue. Add `--no-update` to use the version you installed and disable update checks.

### Compatibility and troubleshooting

| Feature | Android | Native HarmonyOS |
| --- | --- | --- |
| Mirroring and control | Uses ADB and authorized USB debugging. Open apps, mirror the main screen with mouse and keyboard control, or open compatible apps in separate windows. Main-screen mirroring was tested on Android 10. | Requires Windows HDC and authorized USB debugging. The desktop app previews the main screen and accepts taps and swipes. MCP can directly open apps, read controls, and capture screenshots. |
| Computer camera for QR scanning | Requires Android 16 or later, a working system virtual camera, and an existing system app streaming association. | Currently unavailable. |

- If AQR cannot find your phone, check **File transfer** and the USB debugging authorization for Android or compatible HarmonyOS devices. On iPhone, check the USB cable and **Trust This Computer**, then refresh devices in AQR.
- HarmonyOS devices with ADB can use the Android connection. USB connection, app listing, and icons were verified on a Huawei phone running HarmonyOS 4.2.0.
- Standard app windows and PC Mode work without installing the AQR APK on the phone.
- Verify the result on the PC. For WeChat, look for the chat list in the Windows client.
