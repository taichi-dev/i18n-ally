<p align="center">
<img src="https://github.com/lokalise/i18n-ally/blob/master/screenshots/full-logo-new.png?raw=true" alt="logo" width="450"/>
</p>

<h2 align="center">i18n Ally (Meshy Fork)</h2>

<p align='center'>
<a href="./README.md">English</a> | 简体中文
</p>

<p align='center'>
本项目是 <a href="https://github.com/lokalise/i18n-ally">i18n Ally</a> 的 Meshy 内部定制版本，基于官方 v2.13.1 进行功能增强。
</p>

<br>

## Meshy 版本新增功能

### 1. 批量翻译所有缺失 key

新增命令 `i18n-ally.translate-all-missing`，支持一键翻译所有缺失的 key：

- 支持从 Progress 视图中针对**单个 locale** 触发翻译
- 支持一次翻译**所有可见 locale** 的缺失项
- 同时覆盖 `missingKeys`（值为 null/undefined）和 `emptyKeys`（值为空字符串 `""`），确保不遗漏

### 2. 通过 keypath 删除 key

新增命令 `i18n-ally.delete-key-by-keypath`，支持手动输入 keypath 来删除对应的翻译 key：

- 输入完整的 keypath（如 `Workspace.Labels.Dialog.Title`）
- 支持删除单个 key（叶子节点）或整个子树（嵌套命名空间）
- 删除操作会自动移除**所有 locale 文件**中的对应条目
- 删除后自动刷新 Usage Report

---

<p align='center'>
以下为官方 i18n Ally 原始 README 内容
</p>

<br>

<p align="center">
<a href="https://marketplace.visualstudio.com/items?itemName=lokalise.i18n-ally" target="__blank"><img src="https://img.shields.io/visual-studio-marketplace/v/lokalise.i18n-ally.svg?color=blue&amp;label=VS%20Code%20Marketplace&logo=visual-studio-code" alt="Visual Studio Marketplace Version" /></a>
<a href="https://marketplace.visualstudio.com/items?itemName=lokalise.i18n-ally" target="__blank"><img src="https://img.shields.io/visual-studio-marketplace/d/lokalise.i18n-ally.svg?color=4bdbe3" alt="Visual Studio Marketplace Downloads" /></a>
<a href="https://marketplace.visualstudio.com/items?itemName=lokalise.i18n-ally" target="__blank"><img src="https://img.shields.io/visual-studio-marketplace/i/lokalise.i18n-ally.svg?color=63ba83" alt="Visual Studio Marketplace Installs" /></a>
<br/>
<a href="https://github.com/lokalise/i18n-ally/wiki" target="__blank"><img alt="Wiki" src="https://img.shields.io/static/v1?label=docs&message=wiki&color=e3897b"></a>
<a href="https://github.com/lokalise/i18n-ally" target="__blank"><img src="https://img.shields.io/github/last-commit/lokalise/i18n-ally.svg?color=c977be" alt="GitHub last commit" /></a>
<a href="https://github.com/lokalise/i18n-ally/issues" target="__blank"><img src="https://img.shields.io/github/issues/lokalise/i18n-ally.svg?color=a38eed" alt="GitHub issues" /></a>
<a href="https://github.com/lokalise/i18n-ally" target="__blank"><img alt="GitHub stars" src="https://img.shields.io/github/stars/lokalise/i18n-ally?style=social"></a>
</p>

<p align='center'>
<b>v2.0</b> 已更新，伴随新的 <a href='https://github.com/lokalise/i18n-ally/wiki/Migration-v1.x'>可视化编辑器</a> 和 <a href='https://github.com/lokalise/i18n-ally/wiki/Review-System'>审阅系统</a> 🎉
</p>

<p align='center'><i>
<a href="https://github.com/lokalise/i18n-ally/wiki/Migration-v1.x">从 v1.x 迁移到 v2.0</a>
</i></p>
<br>

<p align="center">
<a href='https://github.com/lokalise/i18n-ally/wiki/Supported-Frameworks' target="__blank">
<img src="https://github.com/lokalise/i18n-ally/blob/screenshots/supported-frameworks.png?raw=true" alt="Supported Frameworks" width="500"/>
</a>
</p>

-----

<details>
<summary align='center'><b>⚡️ 截图和功能</b></summary>

<h3 align='center'>内联提示</h3>

![](https://github.com/lokalise/i18n-ally/blob/screenshots/annotation-animated.gif?raw=true)

<h3 align='center'>悬浮窗和快捷操作</h3>

![](https://github.com/lokalise/i18n-ally/blob/screenshots/hover.png?raw=true)

<h3 align='center'>统一管理所有翻译</h3>

![](https://github.com/lokalise/i18n-ally/blob/screenshots/review-sidebar.png?raw=true)

<h3 align='center'><a href='https://github.com/lokalise/i18n-ally/wiki/Editor-UI'>可视化编辑器</a> 和 <a href='https://github.com/lokalise/i18n-ally/wiki/Review-&-Collaboration-System'>审阅系统</a></h3>

![](https://github.com/lokalise/i18n-ally/blob/screenshots/review-editor.png?raw=true)

<h3 align='center'>从代码中提取文案</h3>

![](https://github.com/lokalise/i18n-ally/blob/screenshots/extract.png?raw=true)

<h3 align='center'>缺失文案报告</h3>

![](https://github.com/lokalise/i18n-ally/blob/screenshots/problems.png?raw=true)

<h3 align='center'>机器翻译</h3>

![](https://github.com/lokalise/i18n-ally/blob/screenshots/quick-actions.png?raw=true)

<h3 align='center'>JSON 和 YAML 的内联提示</h3>

![](https://github.com/lokalise/i18n-ally/blob/screenshots/annotation-locale.png?raw=true)

<h3 align="center"> 其他功能 </h3>

- 支持多目录工作区
- 支持远程开发 (Remote Development)
- 支持大多数流行框架
- 插件自身多语言支持 [翻译列表](https://github.com/lokalise/i18n-ally#-multilingual-support)

</details>

-----

## 📖 文档

[查看维基](https://github.com/lokalise/i18n-ally/wiki)!


## 💭 常见问题

[常见问题](https://github.com/lokalise/i18n-ally/wiki/FAQ).


## 📜 支持文件格式

[支持的文件格式](https://github.com/lokalise/i18n-ally/wiki/Supported-Locale-Formats).


## ❤️ 感谢

本插件最初来源于 [think2011/vscode-vue-i18n](https://github.com/think2011/vscode-vue-i18n)，非常感谢 [@think2011](https://github.com/think2011) 的启发。

Vue SFC 的支持来自于 vue-i18n 的作者 [kazupon](https://github.com/kazupon) 的 [kazupon/vue-i18n-locale-message](https://github.com/kazupon/vue-i18n-locale-message)。感谢提供的帮助!

同时也十分感谢所有这些很棒的 [贡献者](https://github.com/lokalise/i18n-ally/graphs/contributors) 和看到这里的你。


## 📄 License

[MIT License](https://github.com/lokalise/i18n-ally/blob/master/LICENSE) © 2021 年至今 [Lokalise Inc.](https://github.com/lokalise)

MIT License © 2019-2020 [Anthony Fu](https://github.com/antfu)

MIT License © 2018-2019 [think2011](https://github.com/think2011)
