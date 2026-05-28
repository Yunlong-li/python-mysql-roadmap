# 06. MySQL 从零入门

## 数据库是什么

数据库是专门保存和查询数据的软件。Excel 也能放表格，但 MySQL 更适合程序长期读写数据。

基本概念：

- 数据库：一组相关表的集合。
- 表：同一类数据的结构。
- 行：一条记录。
- 列：记录里的一个字段。

## 创建数据库

```sql
CREATE DATABASE python_mysql_learning
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE python_mysql_learning;
```

## 创建学生表

```sql
CREATE TABLE students (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  age INT NOT NULL,
  score DECIMAL(5, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 插入数据

```sql
INSERT INTO students (name, age, score)
VALUES ('小明', 18, 92.5);
```

## 查询数据

```sql
SELECT id, name, age, score
FROM students;
```

## 修改和删除

```sql
UPDATE students
SET score = 95
WHERE id = 1;

DELETE FROM students
WHERE id = 1;
```

## 今日练习

创建 `students` 表，插入 5 条数据，查询分数大于 80 的学生。
