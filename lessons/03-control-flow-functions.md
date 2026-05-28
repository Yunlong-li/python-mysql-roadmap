# 03. 条件、循环和函数

## 条件判断

```python
score = int(input("请输入成绩："))

if score >= 90:
    print("优秀")
elif score >= 60:
    print("及格")
else:
    print("需要补习")
```

注意冒号和缩进。Python 用缩进表示代码块。

## 循环

`for` 适合遍历一组已知数据：

```python
scores = [92, 81, 57]

for score in scores:
    print(score)
```

`while` 适合做菜单：

```python
while True:
    command = input("输入 q 退出：")
    if command == "q":
        break
```

## 函数

函数把一段逻辑起名字，方便重复使用：

```python
def get_level(score):
    if score >= 90:
        return "优秀"
    if score >= 60:
        return "及格"
    return "需要补习"

print(get_level(88))
```

## 今日练习

把成绩等级判断封装成函数，然后用循环连续判断 3 个成绩。
