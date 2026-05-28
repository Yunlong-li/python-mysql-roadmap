# 08. Python 连接 MySQL

## 安装依赖

```bash
pip install mysql-connector-python python-dotenv
```

## 保存配置

新建 `.env`：

```text
MYSQL_HOST=127.0.0.1
MYSQL_PORT=3306
MYSQL_USER=root
MYSQL_PASSWORD=你的密码
MYSQL_DATABASE=python_mysql_learning
```

不要把真实密码提交到公开仓库。

## 建立连接

```python
import os
import mysql.connector
from dotenv import load_dotenv

load_dotenv()

connection = mysql.connector.connect(
    host=os.getenv("MYSQL_HOST"),
    port=int(os.getenv("MYSQL_PORT", "3306")),
    user=os.getenv("MYSQL_USER"),
    password=os.getenv("MYSQL_PASSWORD"),
    database=os.getenv("MYSQL_DATABASE"),
)

cursor = connection.cursor(dictionary=True)
cursor.execute("SELECT id, name, score FROM students")

for row in cursor.fetchall():
    print(row)

cursor.close()
connection.close()
```

## 参数化 SQL

不要这样写：

```python
cursor.execute(f"SELECT * FROM students WHERE name = '{name}'")
```

要这样写：

```python
cursor.execute(
    "SELECT * FROM students WHERE name = %s",
    (name,)
)
```

这可以避免 SQL 注入和引号拼接错误。

## 今日练习

用 Python 查询 `students` 表，并按每行一个字典打印出来。
