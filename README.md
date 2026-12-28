# BrowserUserJS

[简体中文](#简体中文) | [English](#english)

A collection of browser userscripts. Browse the scripts below, read what they do, and install them with one click.

## 简体中文

这里收集我开发和维护的浏览器油猴脚本。每个脚本均提供独立介绍、适用网站、版本信息和直接安装链接。

### 如何安装

1. 安装 [Tampermonkey](https://www.tampermonkey.net/) 或其他兼容的用户脚本管理器。
2. 点击脚本列表中的「一键安装」。
3. 在弹出的脚本管理器页面确认安装即可。

脚本更新由用户脚本管理器根据脚本元数据中的更新地址检查。也可以在管理器中手动检查更新。

### 脚本列表

| 脚本 | 功能简介 | 适用网站 | 版本 | 安装 |
| --- | --- | --- | --- | --- |
| **AI 看板娘与额度监控** | ChatGPT、Gemini、Claude 动态桌宠；额度剩余比例与重置倒计时；边缘进度条、贴边气泡、快捷切号和主题设置。 | ChatGPT、Gemini、Claude | 1.1.0 | **[一键安装](https://raw.githubusercontent.com/Autolenuants/BrowserUserJS/main/scripts/ai-mascot-pet-quota-monitor.user.js)** |

### AI 看板娘与额度监控

根据当前网站显示 GPT 龙娘、Gemini 猫娘或 Claude 大小姐。桌宠动作会随页面思考、生成状态及额度状态变化；支持 5 小时和每周额度窗口、重置倒计时、顶部/底部进度条、隐藏后的贴边气泡、账号/工作区切换，以及浅色、深色和跟随系统主题。

角色精灵图通过脚本资源加载，并由用户脚本管理器缓存。额度读取依赖各平台网页接口，平台页面或接口变化、账户权限差异均可能影响相关功能。

**素材致谢：** 角色精灵图来自 [Petdex](https://petdex.dev/) 社区创作者 **Julyfish**（`gpt-bailong`、`claude-daxiaojie`、`hakimi-2`）；GPT 龙娘原始角色设计来自 **ZipZipPipe**。感谢 Petdex（Railly Hugo / Crafter Station）及开源桌宠社区。脚本代码采用 MIT 许可证；第三方角色设计和精灵图不包含在代码许可证内，版权及使用条件仍归原作者所有。

### 使用帮助与反馈

- 安装后可在用户脚本管理器的脚本列表中启用、停用或卸载脚本。
- 如果安装或运行遇到问题，请先确认脚本管理器已启用，并检查脚本是否为最新版本。
- 请通过 [GitHub Issues](https://github.com/Autolenuants/BrowserUserJS/issues) 提交问题或功能建议。反馈时请注明脚本名称、版本、浏览器及用户脚本管理器版本；不要提交 Cookie、访问令牌或其他敏感信息。

## English

BrowserUserJS is a collection of browser userscripts. Each entry includes a short description, supported websites, version, and a direct installation link.

### Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) or another compatible userscript manager.
2. Click an **Install** link below.
3. Confirm the installation in your userscript manager.

Updates are checked by your userscript manager using the update metadata included in each script. You can also check for updates manually.

### Script catalog

| Script | Description | Websites | Version | Install |
| --- | --- | --- | --- | --- |
| **AI Mascot Pet & Quota Monitor** | Animated mascots for ChatGPT, Gemini, and Claude; quota percentages and reset countdowns; edge progress bar, floating bubble, quick account switching, and themes. | ChatGPT, Gemini, Claude | 1.1.0 | **[Install](https://raw.githubusercontent.com/Autolenuants/BrowserUserJS/main/scripts/ai-mascot-pet-quota-monitor.user.js)** |

### AI Mascot Pet & Quota Monitor

Displays GPT Dragon Girl, Gemini Catgirl, or Claude Miss on the corresponding website. Mascot animations react to page activity and quota status. Features include 5-hour and weekly quota windows, reset countdowns, top/bottom edge bars, a snap-to-edge bubble, account/workspace switching, and system/light/dark themes.

Sprite images are loaded as userscript resources and cached by the userscript manager. Quota retrieval relies on website interfaces and may be affected by upstream changes or account-specific access.

**Credits:** Sprite art by **Julyfish** via [Petdex](https://petdex.dev/) (`gpt-bailong`, `claude-daxiaojie`, `hakimi-2`); original GPT Dragon Girl character design by **ZipZipPipe**. Thanks to Petdex (Railly Hugo / Crafter Station) and the open-source desktop pet community. Original script code is licensed under MIT. Third-party character designs and sprite artwork are not covered by that code license and remain subject to their creators' rights and terms.

### Help and feedback

- Enable, disable, or uninstall scripts from your userscript manager.
- If a script does not work, check that your userscript manager is enabled and that you have the latest version.
- Report bugs and feature requests through [GitHub Issues](https://github.com/Autolenuants/BrowserUserJS/issues). Include the script name, version, browser, and userscript manager version. Never include cookies, access tokens, or other sensitive information.
