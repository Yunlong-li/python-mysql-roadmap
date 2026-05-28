# 学生成绩管理系统

## 项目目标

做一个命令行程序，管理学生、课程和成绩。

## 功能清单

1. 查看学生列表。
2. 新增学生。
3. 新增课程。
4. 录入成绩。
5. 查询某个学生的成绩。
6. 查询所有学生平均分。
7. 修改成绩。
8. 删除错误录入的成绩。

## 表设计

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
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id),
  FOREIGN KEY (course_id) REFERENCES courses(id)
);
```

## 推荐代码结构

```text
student-score-manager/
  app.py
  db.py
  schema.sql
  requirements.txt
  .env.example
  README.md
```

## 验收标准

- 能从空数据库初始化表结构。
- 能通过菜单完成新增、查询、修改、删除。
- 所有数据库写入都使用参数化 SQL。
- 程序退出前不会留下未关闭的连接。
- README 能让另一个人照着运行。
