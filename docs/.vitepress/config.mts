import { defineConfig } from 'vitepress'

const base = process.env.DOCS_BASE || '/'
const docsOrigin = (
  process.env.DOCS_ORIGIN || 'https://docs.anibaka.com'
).replace(/\/$/, '')
const socialImage = `${docsOrigin}${base}og.png`

export default defineConfig({
  lang: 'zh-CN',
  title: 'AniBaka Developer',
  titleTemplate: ':title · AniBaka Developer',
  description: 'AniBaka（Baka）项目架构、anx-rule/2 规则开发、测试与部署文档。',
  base,
  cleanUrls: true,
  lastUpdated: true,
  sitemap: { hostname: docsOrigin },
  head: [
    ['meta', { name: 'theme-color', content: '#7357ff' }],
    ['meta', { name: 'color-scheme', content: 'light dark' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:site_name', content: 'AniBaka Developer' }],
    ['meta', { property: 'og:title', content: 'AniBaka Developer' }],
    [
      'meta',
      {
        property: 'og:description',
        content: '从项目架构到 anx-rule/2 规则贡献的一站式开发者文档。'
      }
    ],
    ['meta', { property: 'og:image', content: socialImage }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'AniBaka Developer' }],
    [
      'meta',
      {
        name: 'twitter:description',
        content: '从项目架构到 anx-rule/2 规则贡献的一站式开发者文档。'
      }
    ],
    ['meta', { name: 'twitter:image', content: socialImage }],
    ['link', { rel: 'icon', href: `${base}logo.png` }]
  ],
  markdown: {
    lineNumbers: true,
    codeTransformers: [
      {
        postprocess(code) {
          return code
        }
      }
    ]
  },
  themeConfig: {
    logo: '/logo.png',
    siteTitle: 'AniBaka Developer',
    nav: [
      { text: '指南', link: '/guide/what-is-anibaka' },
      { text: '架构', link: '/architecture/overview' },
      { text: '规则开发', link: '/rules/introduction' },
      { text: '贡献', link: '/rules/contributing' },
      { text: '贡献者', link: '/contributors' },
      { text: '部署', link: '/deployment/' },
      {
        text: 'GitHub',
        items: [
          {
            text: 'AniBaka 应用源码',
            link: 'https://github.com/AniBakaBaka/AniBaka'
          },
          {
            text: '文档站源码',
            link: 'https://github.com/AniBakaBaka/AniBakaWeb'
          }
        ]
      }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '项目指南',
          items: [
            { text: 'AniBaka 是什么', link: '/guide/what-is-anibaka' },
            { text: '快速开始', link: '/guide/getting-started' },
            { text: '功能与平台', link: '/guide/platforms' },
            { text: '项目边界', link: '/guide/project-boundaries' }
          ]
        }
      ],
      '/architecture/': [
        {
          text: '架构',
          items: [
            { text: '整体架构', link: '/architecture/overview' },
            { text: '规则执行链', link: '/architecture/source-engine' },
            { text: '目录与模块', link: '/architecture/project-structure' }
          ]
        }
      ],
      '/rules/': [
        {
          text: '规则开发',
          items: [
            { text: '规则系统概览', link: '/rules/introduction' },
            { text: 'anx-rule/2 格式', link: '/rules/schema' },
            { text: '操作符参考', link: '/rules/operators' },
            { text: '贡献一条规则', link: '/rules/contributing' },
            { text: '调试与排错', link: '/rules/debugging' }
          ]
        }
      ],
      '/development/': [
        {
          text: '客户端开发',
          items: [
            { text: '开发环境', link: '/development/setup' },
            { text: '测试策略', link: '/development/testing' },
            { text: '贡献规范', link: '/development/contributing' }
          ]
        }
      ],
      '/deployment/': [
        {
          text: '文档站部署',
          items: [
            { text: '部署总览', link: '/deployment/' },
            { text: 'Cloudflare', link: '/deployment/cloudflare' },
            { text: '其他静态平台', link: '/deployment/static-hosts' }
          ]
        }
      ],
      '/reference/': [
        {
          text: '参考',
          items: [
            { text: '安全与合规', link: '/reference/security' },
            { text: '常见问题', link: '/reference/faq' }
          ]
        }
      ]
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除查询',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },
    outline: {
      level: [2, 3],
      label: '本页内容'
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    lastUpdated: {
      text: '最后更新'
    },
    editLink: {
      pattern:
        'https://github.com/AniBakaBaka/AniBakaWeb/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/AniBakaBaka/AniBakaWeb',
        ariaLabel: 'AniBakaWeb on GitHub'
      }
    ],
    footer: {
      message: '文档内容采用项目许可证约束；第三方站点与内容不由 AniBaka 提供。',
      copyright: 'AniBaka Developer Documentation'
    }
  }
})
