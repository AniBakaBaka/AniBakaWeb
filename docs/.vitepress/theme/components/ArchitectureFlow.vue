<template>
  <div class="architecture-flow" role="img" aria-label="AniBaka 从界面到媒体播放的分层架构">
    <div class="flow-node accent">
      <span class="flow-kicker">Presentation</span>
      <strong>Pages & Widgets</strong>
      <small>移动端 · 桌面端 · TV</small>
    </div>
    <span class="flow-arrow" aria-hidden="true">→</span>
    <div class="flow-node">
      <span class="flow-kicker">Application</span>
      <strong>Services</strong>
      <small>搜索 · 详情 · 历史 · 下载</small>
    </div>
    <span class="flow-arrow" aria-hidden="true">→</span>
    <div class="flow-node">
      <span class="flow-kicker">Source runtime</span>
      <strong>Adapter + Pipeline</strong>
      <small>规则校验 · 调度 · 解析</small>
    </div>
    <span class="flow-arrow" aria-hidden="true">→</span>
    <div class="flow-node">
      <span class="flow-kicker">Runtime</span>
      <strong>Network & Player</strong>
      <small>HTTP · WebView · media_kit</small>
    </div>
  </div>
</template>
