# 07. SQL 查询与表关系

## 为什么要拆表

如果把学生、课程、成绩全部塞进一张表，数据会重复，也容易改错。数据库设计的核心是把不同对象拆成不同表，再用 `id` 建立关系。

## 三张表

```sql
CREATE TABLE students (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL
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

## 多表查询

```sql
SELECT
  students.name AS student_name,
  courses.name AS course_name,
  scores.score
FROM scores
JOIN students ON scores.student_id = students.id
JOIN courses ON scores.course_id = courses.id;
```

## 分组统计

```sql
SELECT
  students.name,
  AVG(scores.score) AS average_score
FROM scores
JOIN students ON scores.student_id = students.id
GROUP BY students.id, students.name;
```

## 今日练习

建学生表、课程表、成绩表，查询每个学生的平均分。
