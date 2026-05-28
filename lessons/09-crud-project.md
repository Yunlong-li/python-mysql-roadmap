# 09. CRUD 项目开发

CRUD 是四类最常见的数据操作：

- Create：新增
- Read：查询
- Update：修改
- Delete：删除

## 项目目录

```text
student-score-manager/
  app.py
  db.py
  schema.sql
  requirements.txt
  README.md
```

## 数据库连接层

`db.py` 只负责连接数据库：

```python
import os
import mysql.connector
from dotenv import load_dotenv

load_dotenv()


def get_connection():
    return mysql.connector.connect(
        host=os.getenv("MYSQL_HOST", "127.0.0.1"),
        port=int(os.getenv("MYSQL_PORT", "3306")),
        user=os.getenv("MYSQL_USER", "root"),
        password=os.getenv("MYSQL_PASSWORD", ""),
        database=os.getenv("MYSQL_DATABASE", "python_mysql_learning"),
    )
```

## 菜单入口

```python
def show_menu():
    print("1. 查看学生")
    print("2. 新增学生")
    print("3. 修改成绩")
    print("4. 删除学生")
    print("0. 退出")
```

## 开发顺序

1. 先写表结构。
2. 再写查询，因为查询最容易验证。
3. 再写新增。
4. 再写修改和删除。
5. 最后补输入校验和错误处理。

## 今日练习

完成 `查看学生` 和 `新增学生` 两个功能，再继续做修改和删除。
