# Contributing / 仓库维护与发布规范

This document is for repository maintainers and contributors. End-user installation help belongs in README.md.

本文档面向仓库维护者和贡献者。普通用户的安装说明请查看 README.md。

## 1. Repository structure / 仓库结构

```text
BrowserUserJS/
├── README.md
├── CONTRIBUTING.md
├── LICENSE
├── .gitignore
└── scripts/
    └── <english-kebab-case>.user.js
```

- Keep each standalone, installable userscript in `scripts/`.
- Use lowercase English kebab-case filenames ending in `.user.js`.
- Keep metadata at the beginning of each file.
- Keep README focused on script discovery, features, installation, and end-user support.

## 2. Userscript metadata / 脚本元数据

Each script should provide appropriate `@name`, localized names/descriptions where useful, `@namespace`, `@version`, `@description`, `@match` (or `@include`), minimum required `@grant` permissions, and license information.

Use stable repository metadata:

- `@namespace https://github.com/Autolenuants/BrowserUserJS`
- `@homepageURL https://github.com/Autolenuants/BrowserUserJS`
- `@supportURL https://github.com/Autolenuants/BrowserUserJS/issues`
- `@downloadURL https://raw.githubusercontent.com/Autolenuants/BrowserUserJS/main/scripts/<filename>.user.js`
- `@updateURL https://raw.githubusercontent.com/Autolenuants/BrowserUserJS/main/scripts/<filename>.user.js`

Increment `@version` for every published change. Keep the script path and namespace stable so existing installations can update.

## 3. README maintenance / README 更新

For every new or updated script, update both language sections in README with:
- Script name and concise user-facing feature summary.
- Supported websites.
- Current version.
- Direct installation link and, where useful, source link.
- Credits, limitations, and third-party asset notices when applicable.

Do not put maintainer-only platform publishing instructions, import workflows, or release procedures in the user-facing README.

## 4. Publishing to script directories / 发布到脚本平台

GitHub `main` is the canonical source. The standalone Raw URL is the installation/update source:

`https://raw.githubusercontent.com/Autolenuants/BrowserUserJS/main/scripts/<filename>.user.js`

### OpenUserJS

1. Sign in to [OpenUserJS](https://openuserjs.org/).
2. Open [Add Script](https://openuserjs.org/user/add/scripts).
3. Use the site's GitHub import option, authorize GitHub if requested, and select this repository and the target `.user.js` file.
4. Review the imported metadata and source before submitting.
5. After publishing, open the script's OpenUserJS page and verify its displayed version and source. Repeat the platform's update/import workflow when publishing a new version; do not assume GitHub changes automatically sync unless the platform explicitly confirms that feature.

### Greasy Fork

1. Sign in to [Greasy Fork](https://greasyfork.org/).
2. Open [Submit a script](https://greasyfork.org/scripts/new).
3. Use the available import-from-URL or source submission workflow and provide the target GitHub Raw `.user.js` URL, if offered for the account and script.
4. Review the source, metadata, permissions, and platform rules, then submit for review.
5. Check the published script page after submission. Treat the platform copy as separately managed unless an explicit synchronization mechanism is configured and verified.

Platform interfaces and policies may change. Follow the current on-site instructions. A successful GitHub commit does not mean a script has been imported, approved, or published on either directory.

## 5. Quality and security checks / 发布前检查

- Check JavaScript syntax and the userscript metadata block.
- Verify every `@resource` name matches its usage and every URL is valid.
- Review `@grant`, `@connect`, website matches, and external network requests; request only what is necessary.
- Test installation and update behavior in a supported userscript manager.
- Do not commit API keys, access tokens, cookies, private session data, or personal information.
- Verify third-party code, fonts, images, character designs, and sprites have suitable permissions. The repository's MIT license applies to original code only unless explicitly stated otherwise.

## 6. Pull requests / 贡献

Describe the purpose, affected websites, test results, and any new permissions or external endpoints. Keep unrelated changes separate.
