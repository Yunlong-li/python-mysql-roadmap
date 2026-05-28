# MySQL 基础题

## 主键是什么

主键是表中每一行的唯一标识。常见写法是 `id INT PRIMARY KEY AUTO_INCREMENT`。

## 外键是什么

外键用于表达两张表之间的关系。例如成绩表里的 `student_id` 指向学生表的 `id`。

## `WHERE` 的作用是什么

`WHERE` 用来过滤行。没有 `WHERE` 的 `UPDATE` 或 `DELETE` 可能影响整张表。

## `JOIN` 解决什么问题

`JOIN` 用来把多张表中相关的数据组合起来查询。例如通过成绩表连接学生表和课程表。

## 为什么 Python 里要用参数化 SQL

参数化 SQL 可以避免用户输入破坏 SQL 结构，也能减少引号拼接导致的错误。
