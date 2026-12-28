# Contributing / 维护规范

## Adding a userscript / 添加脚本

1. Name each published userscript `scripts/<english-kebab-case>.user.js` (for example, `github-actions-log-copy.user.js`). Avoid spaces, localized filenames, and generic names such as `script.js`.
2. Keep one standalone, installable userscript per `.user.js` file. The metadata block must be at the very beginning of the file.
3. Provide localized `@name` / `@description` fields where useful, and define the minimum necessary website matches and userscript permissions.
4. Set `@namespace` to the repository's stable URL. Set `@homepageURL` and `@supportURL` to the repository and its issue tracker. Set `@downloadURL` and `@updateURL` to `https://raw.githubusercontent.com/Autolenuants/BrowserUserJS/main/scripts/<filename>.user.js`.
5. Increment `@version` on any published update; preserve the existing file path and script identity so installed copies continue to update.
6. Update both README script tables: summary, supported websites, version, installation link, and source link.
7. Do not commit API keys, access tokens, private session data, or third-party materials without appropriate permission. Describe any external network requests and credit all third-party material.
8. Before publishing, check JavaScript syntax, valid metadata, matching `@resource` names, and install behavior in a supported userscript manager. Avoid claiming API quotas are official when they are derived from undocumented website endpoints.

## Releases / 发布

GitHub `main` is the canonical distribution source. OpenUserJS and other catalogs may host synchronized copies or manually uploaded versions. Do not assume a catalog has synchronized until its script page shows the correct version. External platforms may have separate publication policies.

## Pull requests

Explain the purpose, sites affected, and any new permissions or external endpoints. Keep unrelated changes out of the same pull request.