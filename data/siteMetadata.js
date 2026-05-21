/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
  title: 'garry7889 的博客',
  author: 'Garry',
  headerTitle: 'garry7889',
  description: '记录学习、开发与生活的个人博客',
  language: 'zh-cn',
  theme: 'system', // system, dark or light
  siteUrl: 'https://garry7889.github.io/Garry-Blog',
  siteRepo: 'https://github.com/garry7889/Garry-Blog',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/logo.png`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/twitter-card.png`,
  email: '3769914794@qq.com',
  github: 'https://github.com/garry7889',
  locale: 'zh-CN',
  stickyNav: false,
  analytics: {
    umamiAnalytics: {
      umamiWebsiteId: process.env.NEXT_UMAMI_ID,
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
