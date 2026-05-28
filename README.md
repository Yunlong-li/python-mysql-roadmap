# Python + MySQL Roadmap

这是一套面向零基础编程学习者的 Python + MySQL 教程。它参考 `Yunlong-li/ai-agent-engineer-roadmap` 的 VitePress 文档站结构，重新组织为从环境配置、Python 基础、SQL 入门到 Python 连接 MySQL 和完整 CRUD 项目的学习路线。

## 你会学到什么

1. 认识命令行、编辑器、Python 解释器和项目目录。
2. 掌握变量、条件、循环、函数、列表、字典、文件和异常。
3. 掌握 MySQL 数据库、表、主键、外键、增删改查和多表查询。
4. 使用 Python 连接 MySQL，完成参数化 SQL、事务、错误处理和配置管理。
5. 独立完成学生成绩管理系统和书店库存管理系统两个项目。

## 本地运行

```bash
npm install
npm run docs:dev
```

构建静态站点：

```bash
npm run docs:build
```

## GitHub Pages

仓库包含 `.github/workflows/deploy.yml`。推送到 `main` 分支后，GitHub Actions 会使用 VitePress 构建站点并部署到 GitHub Pages。对于项目页仓库，`base` 会在 Actions 中自动设置为 `/<repo-name>/`。

## 推荐学习路径

- 先读 [预备知识和环境](./00-prerequisites.md)。
- 按 [56 天学习计划](./daily-plan.md) 每天推进。
- 每学完 1 到 2 个核心章节，就完成一个 [实验](./labs/)。
- 最后完成 [实战项目](./projects/) 并写项目复盘。
