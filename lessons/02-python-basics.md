# 02. Python 基础语法

## 变量

变量是给数据起名字：

```python
name = "小明"
age = 18
height = 1.75
```

变量名要表达含义。`student_name` 比 `a` 更容易维护。

## 常见数据类型

| 类型 | 示例 | 用途 |
| --- | --- | --- |
| `str` | `"Python"` | 文本 |
| `int` | `18` | 整数 |
| `float` | `3.14` | 小数 |
| `bool` | `True` | 判断真假 |

## 输入和输出

```python
name = input("请输入姓名：")
print("欢迎你，" + name)
```

`input()` 得到的永远是字符串。如果要计算，需要转换：

```python
age_text = input("请输入年龄：")
age = int(age_text)
print(age + 1)
```

## 字符串格式化

推荐使用 f-string：

```python
name = "小明"
score = 95
print(f"{name} 的成绩是 {score}")
```

## 今日练习

写一个 `profile.py`，让用户输入姓名、年龄和城市，然后输出一句完整介绍。
