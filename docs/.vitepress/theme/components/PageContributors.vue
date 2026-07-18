<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useData } from 'vitepress'

interface GitHubUser {
  id: number
  login: string
  avatar_url: string
  html_url: string
}

interface GitHubCommit {
  author: GitHubUser | null
}

interface PageContributor extends GitHubUser {
  commits: number
}

const repository = 'AniBakaBaka/AniBakaWeb'
const { frontmatter, page } = useData()
const contributors = ref<PageContributor[]>([])
const loading = ref(false)
const failed = ref(false)

const sourcePath = computed(() => page.value.relativePath)
const visible = computed(
  () =>
    frontmatter.value.layout !== 'home' &&
    sourcePath.value.endsWith('.md')
)
const historyUrl = computed(
  () =>
    `https://github.com/${repository}/commits/main/docs/${sourcePath.value}`
)

let request: AbortController | undefined

watch(
  sourcePath,
  async (path) => {
    request?.abort()
    contributors.value = []
    failed.value = false

    if (!visible.value) return

    const controller = new AbortController()
    request = controller
    loading.value = true

    try {
      const params = new URLSearchParams({
        path: `docs/${path}`,
        per_page: '100'
      })
      const response = await fetch(
        `https://api.github.com/repos/${repository}/commits?${params}`,
        {
          headers: {
            Accept: 'application/vnd.github+json'
          },
          signal: controller.signal
        }
      )
      if (!response.ok) throw new Error(`GitHub API ${response.status}`)

      const commits = (await response.json()) as GitHubCommit[]
      const users = new Map<string, PageContributor>()

      for (const commit of commits) {
        const author = commit.author
        if (!author || author.login.endsWith('[bot]')) continue

        const contributor = users.get(author.login)
        if (contributor) {
          contributor.commits += 1
        } else {
          users.set(author.login, { ...author, commits: 1 })
        }
      }

      if (request === controller) {
        contributors.value = [...users.values()].sort(
          (a, b) => b.commits - a.commits
        )
      }
    } catch (error) {
      if (
        request === controller &&
        !(error instanceof DOMException && error.name === 'AbortError')
      ) {
        failed.value = true
      }
    } finally {
      if (request === controller) loading.value = false
    }
  },
  { immediate: true }
)
</script>

<template>
  <section v-if="visible" class="page-contributors" aria-live="polite">
    <div class="page-contributors-heading">
      <div>
        <span class="page-contributors-kicker">Contributors</span>
        <h2>本页贡献者</h2>
      </div>
      <a :href="historyUrl" target="_blank" rel="noopener noreferrer">
        查看页面历史
      </a>
    </div>

    <div v-if="contributors.length" class="page-contributors-list">
      <a
        v-for="contributor in contributors"
        :key="contributor.id"
        class="page-contributor"
        :href="contributor.html_url"
        target="_blank"
        rel="noopener noreferrer"
        :title="`${contributor.login}：${contributor.commits} 次页面提交`"
      >
        <img
          :src="`${contributor.avatar_url}&s=80`"
          :alt="`${contributor.login} 的 GitHub 头像`"
          width="40"
          height="40"
          loading="lazy"
          referrerpolicy="no-referrer"
        />
        <span>
          <strong>{{ contributor.login }}</strong>
          <small>{{ contributor.commits }} 次页面提交</small>
        </span>
      </a>
    </div>

    <p v-else class="page-contributors-empty">
      <template v-if="loading">正在读取 GitHub 页面历史…</template>
      <template v-else-if="failed">暂时无法读取 GitHub 页面历史。</template>
      <template v-else>该页面尚无可识别的 GitHub 贡献者。</template>
    </p>
  </section>
</template>
