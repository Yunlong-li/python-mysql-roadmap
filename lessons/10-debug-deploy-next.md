# 10. 调试、部署和下一步

## 调试顺序

遇到项目跑不起来时，按这个顺序排查：

1. Python 文件能否单独运行。
2. 依赖是否安装在当前虚拟环境。
3. `.env` 是否存在，变量名是否拼对。
4. MySQL 服务是否启动。
5. 数据库、表、字段是否存在。
6. SQL 在 MySQL Workbench 中能否单独执行。

## 常见数据库错误

| 错误 | 常见原因 |
| --- | --- |
| Access denied | 用户名或密码错误 |
| Unknown database | 数据库没有创建或名称写错 |
| Table does not exist | 表没有创建或当前数据库不对 |
| Duplicate entry | 主键或唯一字段重复 |
| Cannot add or update child row | 外键对应的数据不存在 |

## 如何展示项目

一个基础项目也要有清晰说明：

- 项目解决什么问题。
- 用了哪些表。
- 如何初始化数据库。
- 如何配置 `.env`。
- 如何运行程序。
- 已实现哪些功能。
- 还可以继续扩展什么。

## 下一步

完成命令行 CRUD 后，可以继续学习：

- Flask 或 FastAPI，把命令行程序改成 Web API。
- SQLAlchemy，学习 ORM。
- pytest，为数据库代码写测试。
- Docker，用容器启动 MySQL。
- 权限、备份、慢查询和索引优化。
