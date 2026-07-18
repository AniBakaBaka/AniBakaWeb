import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import ArchitectureFlow from './components/ArchitectureFlow.vue'
import GitHubContributors from './components/GitHubContributors.vue'
import HomeStats from './components/HomeStats.vue'
import RuleLifecycle from './components/RuleLifecycle.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ArchitectureFlow', ArchitectureFlow)
    app.component('GitHubContributors', GitHubContributors)
    app.component('HomeStats', HomeStats)
    app.component('RuleLifecycle', RuleLifecycle)
  }
} satisfies Theme
