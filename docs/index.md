---
layout: home

hero:
  name: AniBaka
  text: 为规则开发者准备的 Baka 技术文档
  tagline: 理解跨平台客户端、anx-rule/2 管线引擎与规则订阅机制，从第一条可运行规则到完整的 search → detail → play 验证链。
  image:
    src: /logo.png
    alt: AniBaka logo
  actions:
    - theme: brand
      text: 开始阅读
      link: /guide/what-is-anibaka
    - theme: alt
      text: 贡献一条规则
      link: /rules/contributing
    - theme: alt
      text: 查看源码
      link: https://github.com/AniBakaBaka/AniBaka

features:
  - icon: ◇
    title: 规则即数据
    details: anx-rule/2 用可序列化管线描述搜索、详情与播放，不必为每个站点新增一套客户端代码。
  - icon: ↗
    title: 真实播放链
    details: 文档覆盖媒体请求头、Cookie、签名 URL、HLS 分片、WebView 嗅探与直连策略，不止验证“返回了一个字符串”。
  - icon: ⌘
    title: 跨平台客户端
    details: 同一业务核心服务 Windows、Android、macOS、iOS、Android TV 与 Linux 构建形态，并保留平台专属体验。
  - icon: ✓
    title: 可验证的贡献
    details: 静态校验、管线单测、规则集合检查和可选 live probe 组成明确的提交门槛。
  - icon: ⛭
    title: 清晰的分层
    details: UI、服务、规则仓库、适配器、管线解释器、网络宿主和播放器各自承担明确职责。
  - icon: ☁
    title: Serverless 文档站
    details: 本站预渲染为纯静态文件，可部署到 Cloudflare Pages、Workers Static Assets 或任意静态托管平台。
---

<HomeStats />

## 从哪里开始？

如果你第一次接触项目，先读[“AniBaka 是什么”](/guide/what-is-anibaka)，再通过[整体架构](/architecture/overview)建立全局认识。

如果你的目标是修复或新增站点规则，直接进入[规则系统概览](/rules/introduction)，然后跟随[贡献一条规则](/rules/contributing)完成开发与验证。
