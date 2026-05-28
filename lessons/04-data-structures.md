# 04. 列表、字典和数据整理

## 列表

列表保存多个同类数据：

```python
students = ["小明", "小红", "小刚"]
students.append("小丽")
print(students[0])
```

## 字典

字典保存一条对象信息：

```python
student = {
    "name": "小明",
    "age": 18,
    "score": 92
}

print(student["name"])
```

## 列表套字典

这是进入数据库前最重要的数据结构：

```python
students = [
    {"name": "小明", "score": 92},
    {"name": "小红", "score": 88},
    {"name": "小刚", "score": 57}
]

for student in students:
    print(f"{student['name']}：{student['score']}")
```

## 统计平均分

```python
total = 0

for student in students:
    total = total + student["score"]

average = total / len(students)
print(f"平均分：{average}")
```

## 今日练习

用列表套字典保存 5 名学生，输出最高分学生姓名。
