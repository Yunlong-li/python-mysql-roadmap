from db import get_connection


def list_students():
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    cursor.execute("SELECT id, name, age, score FROM students ORDER BY id")
    rows = cursor.fetchall()
    cursor.close()
    connection.close()

    if not rows:
        print("暂无学生数据")
        return

    for row in rows:
        print(f"{row['id']}. {row['name']} | 年龄：{row['age']} | 分数：{row['score']}")


def create_student():
    name = input("姓名：").strip()
    age = int(input("年龄："))
    score = float(input("分数："))

    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute(
        "INSERT INTO students (name, age, score) VALUES (%s, %s, %s)",
        (name, age, score),
    )
    connection.commit()
    cursor.close()
    connection.close()
    print("新增成功")


def update_score():
    student_id = int(input("学生 ID："))
    score = float(input("新分数："))

    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute(
        "UPDATE students SET score = %s WHERE id = %s",
        (score, student_id),
    )
    connection.commit()
    changed = cursor.rowcount
    cursor.close()
    connection.close()
    print("修改成功" if changed else "没有找到这个学生")


def delete_student():
    student_id = int(input("学生 ID："))

    connection = get_connection()
    cursor = connection.cursor()
    cursor.execute("DELETE FROM students WHERE id = %s", (student_id,))
    connection.commit()
    changed = cursor.rowcount
    cursor.close()
    connection.close()
    print("删除成功" if changed else "没有找到这个学生")


def show_menu():
    print()
    print("1. 查看学生")
    print("2. 新增学生")
    print("3. 修改成绩")
    print("4. 删除学生")
    print("0. 退出")


def main():
    while True:
        show_menu()
        choice = input("请选择：").strip()

        try:
            if choice == "1":
                list_students()
            elif choice == "2":
                create_student()
            elif choice == "3":
                update_score()
            elif choice == "4":
                delete_student()
            elif choice == "0":
                print("再见")
                break
            else:
                print("无效选择")
        except ValueError:
            print("输入格式不正确，请输入数字")
        except Exception as error:
            print(f"操作失败：{error}")


if __name__ == "__main__":
    main()
