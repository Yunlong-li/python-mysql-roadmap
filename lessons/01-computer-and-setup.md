# 01. 电脑、命令行和环境

## 你先要理解的事

编程不是在某个神秘软件里写魔法，而是在文件里写文本，然后让解释器或数据库程序执行这些文本。

- `.py` 文件交给 Python 执行。
- `.sql` 文件交给 MySQL 执行。
- 终端负责让你输入命令。
- VS Code 负责帮你编辑和管理文件。

## 第一个 Python 文件

新建 `hello.py`：

```python
print("你好，Python")
```

在同一目录打开终端，运行：

```bash
python hello.py
```

如果你看到 `你好，Python`，说明 Python、文件路径和终端都已经配合起来。

## 命令行最少要会这些

```bash
pwd
ls
cd day01
python hello.py
```

Windows PowerShell 中也可以使用：

```powershell
Get-Location
Get-ChildItem
Set-Location day01
python hello.py
```

## 路径错误是新手第一大问题

如果终端提示找不到文件，先检查三件事：

1. 终端当前目录是不是文件所在目录。
2. 文件名是否真的叫 `hello.py`，不是 `hello.py.txt`。
3. 文件是否保存。

## 今日练习

1. 创建 `day01` 目录。
2. 在里面创建 `hello.py`。
3. 修改输出内容为你的名字和今天日期。
4. 在终端运行它。
