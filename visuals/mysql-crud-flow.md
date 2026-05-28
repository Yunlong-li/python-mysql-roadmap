# MySQL CRUD 流程

```mermaid
sequenceDiagram
  participant User as 用户
  participant Python as Python 程序
  participant MySQL as MySQL 数据库

  User->>Python: 输入菜单和数据
  Python->>Python: 校验输入
  Python->>MySQL: 执行参数化 SQL
  MySQL-->>Python: 返回结果或影响行数
  Python->>Python: commit 或 rollback
  Python-->>User: 展示执行结果
```

新增、修改、删除都要关注事务；查询通常不需要 `commit()`。
