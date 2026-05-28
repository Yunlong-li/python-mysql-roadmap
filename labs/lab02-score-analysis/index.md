# Lab 02：学生成绩分析

## 目标

使用列表、字典、循环和函数完成一次小型数据分析。

## 示例代码

```python
students = [
    {"name": "小明", "score": 92},
    {"name": "小红", "score": 88},
    {"name": "小刚", "score": 57},
    {"name": "小丽", "score": 76},
]


def get_average(items):
    total = 0
    for item in items:
        total += item["score"]
    return total / len(items)


def get_passed_students(items):
    passed = []
    for item in items:
        if item["score"] >= 60:
            passed.append(item)
    return passed


print(f"平均分：{get_average(students)}")
print("及格学生：")

for student in get_passed_students(students):
    print(student["name"])
```

## 任务

1. 增加 3 名学生。
2. 输出最高分和最低分。
3. 输出不及格学生名单。
4. 把统计逻辑拆成函数。

## 自测

你能说清楚为什么这里使用“列表套字典”，而不是只用一个列表吗？
