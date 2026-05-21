interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
}

const projectsData: Project[] = [
  {
    title: 'Garry-Blog',
    description: '基于 Next.js 与 Tailwind 的个人博客，使用 GitHub Pages 部署。',
    imgSrc: '/static/images/logo.png',
    href: 'https://github.com/garry7889/Garry-Blog',
  },
]

export default projectsData
