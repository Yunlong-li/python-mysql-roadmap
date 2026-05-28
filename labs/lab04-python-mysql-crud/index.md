# Lab 04：Python + MySQL CRUD

## 目标

用 Python 完成学生表的查询和新增。

## 安装依赖

```bash
pip install mysql-connector-python python-dotenv
```

## 最小查询

```python
from db import get_connection


def list_students():
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    cursor.execute("SELECT id, name, age FROM students ORDER BY id")

    for row in cursor.fetchall():
        print(f"{row['id']} - {row['name']} - {row['age']}")

    cursor.close()
    connection.close()


list_students()
```

## 新增学生

```python
from db import get_connection


def create_student(name, age):
    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute(
        "INSERT INTO students (name, age) VALUES (%s, %s)",
        (name, age),
    )
    connection.commit()
    cursor.close()
    connection.close()


create_student("小丽", 18)
```

## 自测

- 为什么新增、修改、删除后要调用 `commit()`？
- 为什么 SQL 里使用 `%s`，而不是 f-string？
