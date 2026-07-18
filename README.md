# AniBaka Developer Documentation

[![Docs CI](https://github.com/AniBakaBaka/AniBakaWeb/actions/workflows/docs.yml/badge.svg)](https://github.com/AniBakaBaka/AniBakaWeb/actions/workflows/docs.yml)
[![VitePress](https://img.shields.io/badge/VitePress-1.6-646CFF?logo=vitepress)](https://vitepress.dev/)
[![License](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)

AniBaka 的开发者文档站，面向客户端开发者、规则贡献者和部署维护者。

- 在线文档：[docs.anibaka.com](https://docs.anibaka.com)
- 应用源码：[AniBakaBaka/AniBaka](https://github.com/AniBakaBaka/AniBaka)
- 文档源码：[AniBakaBaka/AniBakaWeb](https://github.com/AniBakaBaka/AniBakaWeb)

## 文档内容

- AniBaka / Baka 的项目定位、能力边界与平台支持
- Flutter 客户端整体架构、核心服务与目录结构
- `anx-rule/2` 规则格式、管线操作符和执行模型
- 规则贡献、真实媒体验证与常见故障排查
- 客户端开发环境、测试策略和贡献规范
- Cloudflare Pages、Workers Static Assets 及其他静态平台部署

## 开始开发

需要 Node.js 20 或更高版本。

```bash
git clone https://github.com/AniBakaBaka/AniBakaWeb.git
cd AniBakaWeb
npm ci
npm run docs:dev
```

VitePress 开发服务器启动后会输出本地访问地址。

## 构建与预览

```bash
npm run docs:build
npm run docs:preview
```

静态产物位于 `docs/.vitepress/dist`。Pull Request 和主分支推送会由 GitHub Actions 执行生产构建检查。

## Cloudflare Workers

仓库使用 Workers Static Assets，`wrangler.jsonc` 已声明 `docs.anibaka.com` Custom Domain：

```bash
npx wrangler login
npm run deploy:worker
```

Cloudflare 会上传 `docs/.vitepress/dist`，创建或更新自定义域名 DNS 与证书。其他平台的构建参数见[部署文档](https://docs.anibaka.com/deployment/)。

## 参与贡献

文档页面底部提供“在 GitHub 上编辑此页”。较大的内容、主题或构建修改请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)，然后提交 Pull Request。

应用代码、播放器或规则引擎修改请提交到 [AniBakaBaka/AniBaka](https://github.com/AniBakaBaka/AniBaka)；本文档站本身的修改提交到当前仓库。

## 许可证

文档内容与站点代码采用 [GNU General Public License v3.0](LICENSE)，SPDX 标识为 `GPL-3.0-only`。
