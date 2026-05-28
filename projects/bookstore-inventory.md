# 书店库存管理系统

## 项目目标

在学生成绩系统之后，做一个更接近真实业务的库存系统。它会让你练习多表关系和库存变更。

## 功能清单

1. 新增图书。
2. 查看库存。
3. 入库。
4. 出库。
5. 查询库存变更记录。
6. 查询库存低于阈值的图书。

## 表设计思路

- `books` 保存图书基础信息。
- `stock_movements` 保存库存变更流水。
- 图书当前库存可以存在 `books.stock`，流水表用于追踪原因。

## 示例表

```sql
CREATE TABLE books (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(100) NOT NULL,
  author VARCHAR(80) NOT NULL,
  stock INT NOT NULL DEFAULT 0
);

CREATE TABLE stock_movements (
  id INT PRIMARY KEY AUTO_INCREMENT,
  book_id INT NOT NULL,
  change_amount INT NOT NULL,
  reason VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (book_id) REFERENCES books(id)
);
```

## 关键难点

出库时不能让库存变成负数。正确顺序是：

1. 查询当前库存。
2. 判断库存是否足够。
3. 更新 `books.stock`。
4. 插入一条 `stock_movements` 流水。
5. 用事务保证第 3 和第 4 步同时成功或同时失败。
