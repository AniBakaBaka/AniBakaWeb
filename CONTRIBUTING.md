# 参与贡献

感谢你帮助完善 AniBaka 开发者文档。

## 选择正确的仓库

- 客户端、播放器、规则引擎和应用功能：提交到 [AniBakaBaka/AniBaka](https://github.com/AniBakaBaka/AniBaka)。
- 文档内容、VitePress 主题、站点构建与部署：提交到 [AniBakaBaka/AniBakaWeb](https://github.com/AniBakaBaka/AniBakaWeb)。

如果只是修正文案或示例，可以在文档页面底部点击“在 GitHub 上编辑此页”。

## 本地环境

需要 Node.js 20 或更高版本。

```bash
git clone https://github.com/AniBakaBaka/AniBakaWeb.git
cd AniBakaWeb
npm ci
npm run docs:dev
```

## 提交流程

1. Fork 本仓库。
2. 从 `main` 创建单一目的分支。
3. 修改 Markdown、主题组件或配置。
4. 运行生产构建。
5. 提交清晰的 Commit 和 Pull Request。

```bash
npm run docs:build
git diff --check
```

## 内容要求

- 以当前 `AniBaka` 源码和可验证行为为准，不复制已经过期的旧说明。
- 命令、文件路径、字段名和操作符使用代码格式。
- 新增页面后同步更新 VitePress 导航或侧栏。
- 规则示例必须移除 Cookie、Token、账户信息和其他敏感数据。
- 不把第三方站点的短期网络波动描述成稳定协议。
- 不承诺项目无法控制的内容可用性、授权状态或平台能力。

## Pull Request

PR 描述应说明：

- 修改了什么，以及面向哪类开发者。
- 信息来源或对应源码位置。
- 是否改变导航、构建或部署配置。
- 已运行的检查。
- 页面外观变化的截图（如适用）。

请避免无关格式化、构建产物和 `node_modules`。生成目录 `docs/.vitepress/dist` 不应提交。

## 许可证

提交贡献即表示你有权按本仓库的 [GNU GPL v3.0](LICENSE) 许可证提供该内容或代码。
