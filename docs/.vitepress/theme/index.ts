import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import type { Theme } from 'vitepress'
import ArchitectureFlow from './components/ArchitectureFlow.vue'
import GitHubContributors from './components/GitHubContributors.vue'
import HomeStats from './components/HomeStats.vue'
import PageContributors from './components/PageContributors.vue'
import RuleLifecycle from './components/RuleLifecycle.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'doc-footer-before': () => h(PageContributors)
    }),
  enhanceApp({ app }) {
    app.component('ArchitectureFlow', ArchitectureFlow)
    app.component('GitHubContributors', GitHubContributors)
    app.component('HomeStats', HomeStats)
    app.component('RuleLifecycle', RuleLifecycle)
  }
} satisfies Theme
