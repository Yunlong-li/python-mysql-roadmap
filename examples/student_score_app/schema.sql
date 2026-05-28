CREATE DATABASE IF NOT EXISTS python_mysql_learning
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE python_mysql_learning;

CREATE TABLE IF NOT EXISTS students (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  age INT NOT NULL,
  score DECIMAL(5, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_student_name (name)
);

INSERT INTO students (name, age, score)
VALUES
  ('小明', 18, 92.50),
  ('小红', 17, 88.00),
  ('小刚', 18, 57.50)
ON DUPLICATE KEY UPDATE name = VALUES(name);
