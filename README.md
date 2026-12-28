# BrowserUserJS

[简体中文](#简体中文) | [English](#english)

A collection of browser userscripts maintained on GitHub. Scripts are distributed as standalone `.user.js` files and can be installed directly with Tampermonkey or other compatible userscript managers.

## 简体中文

这个仓库集中维护各种浏览器油猴脚本。每个脚本都有独立的英文文件名、版本号和直达安装链接，可从 GitHub 直接安装，也可导入 OpenUserJS 等脚本平台。

### 安装方式

1. 在浏览器中安装 [Tampermonkey](https://www.tampermonkey.net/)（或其他兼容的用户脚本管理器）。
2. 点击下方对应的 **安装脚本** 链接，在脚本管理器中确认安装。
3. 后续更新将通过脚本头部的 `@updateURL` / `@downloadURL` 检查；安装管理器的更新检查策略可能有所不同。

### 脚本列表

| 脚本 | 简介 | 适用网站 | 版本 | 安装 | 源码 |
| --- | --- | --- | --- | --- | --- |
| **AI 看板娘与额度监控** (AI Mascot Pet & Quota Monitor) | ChatGPT / Gemini / Claude 动态看板娘、额度窗口与重置倒计时、边缘进度条、贴边气泡、快捷切号和主题设置。 | ChatGPT、Gemini、Claude | `1.1.0` | **[一键安装](https://raw.githubusercontent.com/Autolenuants/BrowserUserJS/main/scripts/ai-mascot-pet-quota-monitor.user.js)** | [查看源码](scripts/ai-mascot-pet-quota-monitor.user.js) |

#### AI 看板娘与额度监控

根据不同网站显示 GPT 龙娘、Gemini 猫娘或 Claude 大小姐，支持跟随页面状态的角色动画、额度剩余比例、重置倒计时、顶/底部进度条、隐藏后的贴边气泡、账号/工作区切换和个性化设置。角色精灵图通过 `@resource` 加载并交由脚本管理器缓存。额度功能依赖各平台网页接口，平台更新或账户权限差异可能影响可用性。

**致谢与素材：** 角色精灵图来自 [Petdex](https://petdex.dev/) 社区创作者 **Julyfish**（`gpt-bailong`、`claude-daxiaojie`、`hakimi-2`）；GPT 龙娘原始角色设计归 **ZipZipPipe**。感谢 Petdex（Railly Hugo / Crafter Station）与开源桌宠社区。代码按 MIT 协议发布；第三方角色、精灵图不受本仓库 MIT 代码许可覆盖，权利归原作者所有，请遵守素材原有授权要求。

### 仓库规范

```text
BrowserUserJS/
├── README.md
├── LICENSE
├── .gitignore
├── CONTRIBUTING.md
└── scripts/
    └── ai-mascot-pet-quota-monitor.user.js
```

- 每个可安装脚本放在 `scripts/` 下，按 **小写英文 kebab-case** 命名，并以 `.user.js` 结尾。
- 每个脚本应包含有效的 `==UserScript==` 元数据块，至少提供 `@name`、`@namespace`、`@version`、`@description`、`@match`（或 `@include`）、`@grant` 及适当的许可证信息。
- 对应的 `@downloadURL` 和 `@updateURL` 应指向 `main/scripts/<file>.user.js` 的 GitHub Raw 地址；发布新版本时必须同步更新 `@version`。
- 更新 README 中的脚本简介、版本号、安装链接和源码链接；不要把敏感 Token、会话 Cookie 或个人数据提交进仓库。
- 对于开源脚本中使用的第三方字体、图片、精灵图、代码等，单独核实版权和许可，MIT 许可不自动覆盖这些素材。

### 分发平台

- **GitHub 直接安装：** 使用上表的 Raw `.user.js` 链接。
- **OpenUserJS：** 登录后进入 [Add Script](https://openuserjs.org/user/add/scripts)，选择 GitHub 导入功能并从仓库中选择相应 `.user.js` 文件；实际导入方式以网站界面为准。
- **Greasy Fork：** 可以通过 [发布脚本](https://greasyfork.org/scripts/new) 页面导入，并根据平台提供的同步选项设置 GitHub 源代码同步。平台发布版本与 GitHub 更新机制需自行核对，避免覆盖错误。

问题与建议请通过 [Issues](https://github.com/Autolenuants/BrowserUserJS/issues) 反馈。

## English

BrowserUserJS is a growing collection of standalone userscripts. All installable scripts live in `scripts/` and use lowercase `kebab-case.user.js` filenames.

### Install

Install [Tampermonkey](https://www.tampermonkey.net/) or another compatible userscript manager, then follow an **Install** link below and confirm the installation.

| Script | Description | Sites | Version | Install | Source |
| --- | --- | --- | --- | --- | --- |
| **AI Mascot Pet & Quota Monitor** | Animated AI mascots, quota percentages and reset countdowns, edge progress bar, floating bubble, account switching, and themes. | ChatGPT, Gemini, Claude | `1.1.0` | **[Install](https://raw.githubusercontent.com/Autolenuants/BrowserUserJS/main/scripts/ai-mascot-pet-quota-monitor.user.js)** | [Source](scripts/ai-mascot-pet-quota-monitor.user.js) |

The script selects GPT Dragon Girl, Gemini Catgirl, or Claude Miss for the corresponding platform. Quota retrieval relies on website interfaces and may be affected by upstream changes or account access. Sprite resources are declared via `@resource` and cached by compatible userscript managers.

**Credits:** Sprite art by **Julyfish** via [Petdex](https://petdex.dev/) (`gpt-bailong`, `claude-daxiaojie`, `hakimi-2`). Original GPT Dragon Girl character design by **ZipZipPipe**. Thanks to Petdex (Railly Hugo / Crafter Station) and the open-source desktop pet community. Source code is released under the MIT License; third-party artwork is excluded and remains subject to its original owners' rights and licensing terms.

### Publishing and maintenance

Scripts are distributed directly from GitHub Raw URLs. To add a script, place it in `scripts/`, maintain valid userscript metadata, set `@downloadURL` and `@updateURL` to its Raw URL, increment `@version` for every release, and add its summary and installation link to both README tables. OpenUserJS provides a GitHub import option for `.user.js` files; other directories and supporting assets can be added as the project grows. See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

[Report an issue](https://github.com/Autolenuants/BrowserUserJS/issues).