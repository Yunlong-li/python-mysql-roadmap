# Lab 03：MySQL 表设计

## 目标

把 Python 里的“学生成绩列表”转换成 MySQL 表。

## 建库

```sql
CREATE DATABASE python_mysql_learning
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE python_mysql_learning;
```

## 建表

```sql
CREATE TABLE students (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  age INT NOT NULL
);

CREATE TABLE courses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL
);

CREATE TABLE scores (
  id INT PRIMARY KEY AUTO_INCREMENT,
  student_id INT NOT NULL,
  course_id INT NOT NULL,
  score DECIMAL(5, 2) NOT NULL,
  FOREIGN KEY (student_id) REFERENCES students(id),
  FOREIGN KEY (course_id) REFERENCES courses(id)
);
```

## 插入测试数据

```sql
INSERT INTO students (name, age) VALUES ('小明', 18), ('小红', 17);
INSERT INTO courses (name) VALUES ('Python'), ('MySQL');
INSERT INTO scores (student_id, course_id, score) VALUES (1, 1, 92), (1, 2, 88), (2, 1, 95);
```

## 查询

```sql
SELECT students.name, courses.name AS course_name, scores.score
FROM scores
JOIN students ON scores.student_id = students.id
JOIN courses ON scores.course_id = courses.id;
```

## 自测

如果删除 `students` 表中的一名学生，`scores` 表会发生什么？为什么？
