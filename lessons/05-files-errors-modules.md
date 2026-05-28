# 05. 文件、异常和模块

## 读写文件

```python
with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("今天学了 Python 文件操作\n")

with open("notes.txt", "r", encoding="utf-8") as file:
    content = file.read()
    print(content)
```

`with` 会在读写结束后自动关闭文件。

## 异常处理

用户输入不一定符合预期：

```python
try:
    score = int(input("请输入成绩："))
    print(score)
except ValueError:
    print("成绩必须是数字")
```

## 模块

把常用函数放进单独文件。例如 `grade.py`：

```python
def get_level(score):
    if score >= 90:
        return "优秀"
    if score >= 60:
        return "及格"
    return "需要补习"
```

在 `main.py` 中使用：

```python
from grade import get_level

print(get_level(91))
```

## 今日练习

写一个程序，把用户输入的学习日志追加到 `daily-log.txt`，输入为空时提示重新输入。
