import { defineConfig } from 'vitepress'

function encodeMermaidCode(code: string) {
  return encodeURIComponent(code)
}

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? ''
const isUserOrOrgPage = repoName.endsWith('.github.io')
const defaultGitHubPagesBase =
  process.env.GITHUB_ACTIONS && repoName && !isUserOrOrgPage ? `/${repoName}/` : '/'
const base = process.env.VITEPRESS_BASE || defaultGitHubPagesBase

export default defineConfig({
  lang: 'zh-CN',
  title: 'Python + MySQL 零基础路线图',
  description: '从电脑操作、Python 基础、SQL 入门到 Python 连接 MySQL 和完整 CRUD 项目的零基础教程',
  base,
  lastUpdated: true,
  cleanUrls: true,
  head: [
    ['meta', { name: 'theme-color', content: '#0f766e' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'Python MySQL Roadmap' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Python MySQL Roadmap',
    nav: [
      { text: '首页', link: '/' },
      { text: '学习计划', link: '/daily-plan' },
      { text: '核心教程', link: '/lessons/01-computer-and-setup' },
      { text: '实验', link: '/labs/' },
      { text: '项目', link: '/projects/' },
      { text: '面试自测', link: '/interview/' }
    ],
    sidebar: [
      {
        text: '开始',
        items: [
          { text: '课程首页', link: '/' },
          { text: '预备知识和环境', link: '/00-prerequisites' },
          { text: '56 天学习计划', link: '/daily-plan' }
        ]
      },
      {
        text: '核心教程',
        collapsed: false,
        items: [
          { text: '01. 电脑、命令行和环境', link: '/lessons/01-computer-and-setup' },
          { text: '02. Python 基础语法', link: '/lessons/02-python-basics' },
          { text: '03. 条件、循环和函数', link: '/lessons/03-control-flow-functions' },
          { text: '04. 列表、字典和数据整理', link: '/lessons/04-data-structures' },
          { text: '05. 文件、异常和模块', link: '/lessons/05-files-errors-modules' },
          { text: '06. MySQL 从零入门', link: '/lessons/06-mysql-from-zero' },
          { text: '07. SQL 查询与表关系', link: '/lessons/07-sql-query-relations' },
          { text: '08. Python 连接 MySQL', link: '/lessons/08-python-mysql-connector' },
          { text: '09. CRUD 项目开发', link: '/lessons/09-crud-project' },
          { text: '10. 调试、部署和下一步', link: '/lessons/10-debug-deploy-next' }
        ]
      },
      {
        text: '动手实验',
        collapsed: true,
        items: [
          { text: '实验总览', link: '/labs/' },
          { text: 'Lab 01：命令行和 Python', link: '/labs/lab01-cli-python/' },
          { text: 'Lab 02：学生成绩分析', link: '/labs/lab02-score-analysis/' },
          { text: 'Lab 03：MySQL 表设计', link: '/labs/lab03-mysql-schema/' },
          { text: 'Lab 04：Python + MySQL CRUD', link: '/labs/lab04-python-mysql-crud/' }
        ]
      },
      {
        text: '实战项目',
        collapsed: false,
        items: [
          { text: '项目总览', link: '/projects/' },
          { text: '学生成绩管理系统', link: '/projects/student-score-manager' },
          { text: '书店库存管理系统', link: '/projects/bookstore-inventory' }
        ]
      },
      {
        text: '图解',
        collapsed: true,
        items: [
          { text: '图解总览', link: '/visuals/' },
          { text: '学习路线图', link: '/visuals/learning-roadmap' },
          { text: 'Python 程序执行流程', link: '/visuals/python-execution-flow' },
          { text: 'MySQL CRUD 流程', link: '/visuals/mysql-crud-flow' }
        ]
      },
      {
        text: '自测和模板',
        collapsed: true,
        items: [
          { text: '面试自测', link: '/interview/' },
          { text: 'Python 基础题', link: '/interview/python-basics' },
          { text: 'MySQL 基础题', link: '/interview/mysql-basics' },
          { text: '学习日志模板', link: '/templates/daily-log' },
          { text: '项目复盘模板', link: '/templates/project-retrospective' }
        ]
      }
    ],
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    lastUpdated: {
      text: '最后更新',
      formatOptions: {
        dateStyle: 'medium',
        timeStyle: 'short'
      }
    },
    search: {
      provider: 'local'
    },
    footer: {
      message: 'Built with VitePress for Python and MySQL beginners.',
      copyright: 'Copyright © 2026'
    }
  },
  markdown: {
    lineNumbers: true,
    config(md) {
      const defaultFence =
        md.renderer.rules.fence ||
        ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options))

      md.renderer.rules.fence = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        const language = token.info.trim().split(/\s+/)[0]

        if (language === 'mermaid') {
          return `<ClientOnly><MermaidDiagram code="${encodeMermaidCode(token.content)}" /></ClientOnly>`
        }

        return defaultFence(tokens, idx, options, env, self)
      }
    }
  }
})
