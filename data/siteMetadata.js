/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
  title: 'garry7889 的博客',
  author: 'Garry',
  headerTitle: 'garry7889',
  description: '记录学习、开发与生活的个人博客',
  language: 'zh-cn',
  theme: 'system', // system, dark or light
  // GitHub Pages: https://garry7889.github.io/Garry-Blog/
  siteUrl: 'https://garry7889.github.io/Garry-Blog',
  siteRepo: 'https://github.com/garry7889/Garry-Blog',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/logo.png`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/twitter-card.png`,
  // 填写后页脚会显示邮箱图标，格式: mailto:your@email.com
  email: '',
  github: 'https://github.com/garry7889',
  // 按需取消注释并填写
  // x: 'https://x.com/Kerwin1640',
  // twitter: 'https://twitter.com/Kerwin1640',
  // linkedin: 'https://www.linkedin.com/in/kerwin1640',
  // mastodon: '',
  // facebook: '',
  // youtube: '',
  // threads: '',
  // instagram: '',
  // medium: '',
  // bluesky: '',
  locale: 'zh-CN',
  stickyNav: false,
  analytics: {
    // 使用分析服务时，需在 next.config.js 的 CSP 中加入对应域名
    umamiAnalytics: {
      umamiWebsiteId: process.env.NEXT_UMAMI_ID,
    },
  },
  // 配置 .env 中的 API Key 后再启用 Newsletter
  // newsletter: {
  //   provider: 'buttondown',
  // },
  comments: {
    provider: 'giscus',
    giscusConfig: {
      repo: process.env.NEXT_PUBLIC_GISCUS_REPO,
      repositoryId: process.env.NEXT_PUBLIC_GISCUS_REPOSITORY_ID,
      category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY,
      categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID,
      mapping: 'pathname',
      reactions: '1',
      metadata: '0',
      theme: 'light',
      darkTheme: 'transparent_dark',
      themeURL: '',
      lang: 'zh-CN',
    },
  },
  search: {
    provider: 'kbar',
    kbarConfig: {
      searchDocumentsPath: `${process.env.BASE_PATH || ''}/search.json`,
    },
  },
}

module.exports = siteMetadata
