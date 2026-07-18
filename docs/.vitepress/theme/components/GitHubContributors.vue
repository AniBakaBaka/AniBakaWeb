<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

interface Contributor {
  id: number
  login: string
  avatar_url: string
  html_url: string
  contributions: number
  type: string
}

const props = withDefaults(
  defineProps<{
    repository?: string
  }>(),
  {
    repository: 'AniBakaBaka/AniBakaWeb'
  }
)

const contributors = ref<Contributor[]>([])
const loading = ref(true)
const failed = ref(false)
const repositoryUrl = computed(
  () => `https://github.com/${props.repository}/graphs/contributors`
)

onMounted(async () => {
  try {
    const response = await fetch(
      `https://api.github.com/repos/${props.repository}/contributors?per_page=100`,
      {
        headers: {
          Accept: 'application/vnd.github+json'
        }
      }
    )
    if (!response.ok) throw new Error(`GitHub API ${response.status}`)
    const data = (await response.json()) as Contributor[]
    contributors.value = data.filter(
      (contributor) => contributor.type === 'User'
    )
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="contributors-panel" aria-live="polite">
    <div v-if="loading" class="contributors-status">
      正在从 GitHub 读取贡献者…
    </div>

    <div v-else-if="contributors.length" class="contributors-grid">
      <a
        v-for="contributor in contributors"
        :key="contributor.id"
        class="contributor-card"
        :href="contributor.html_url"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          :src="`${contributor.avatar_url}&s=128`"
          :alt="`${contributor.login} 的 GitHub 头像`"
          width="56"
          height="56"
          loading="lazy"
          referrerpolicy="no-referrer"
        />
        <span>
          <strong>{{ contributor.login }}</strong>
          <small>{{ contributor.contributions }} 次贡献</small>
        </span>
      </a>
    </div>

    <div v-else class="contributors-status">
      <p v-if="failed">暂时无法连接 GitHub API。</p>
      <p v-else>仓库正在等待第一位贡献者。</p>
      <a :href="repositoryUrl" target="_blank" rel="noopener noreferrer">
        在 GitHub 查看完整贡献记录
      </a>
    </div>
  </div>
</template>
