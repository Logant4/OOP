# 02 Student Grades - Procedural Version
# Task: Refactor this program into an object-oriented version.
# Suggested class: Student

student_name = "Priya"
grades = [72, 81, 68]


def add_grade(grade):
    if 0 <= grade <= 100:
        grades.append(grade)
    else:
        print("Grade must be between 0 and 100.")


def calculate_average():
    total = 0
    for grade in grades:
        total += grade
    return total / len(grades)


def get_result():
    average = calculate_average()
    if average >= 70:
        return "Distinction"
    elif average >= 50:
        return "Pass"
    else:
        return "Fail"


def display_report():
    print(f"Student: {student_name}")
    print(f"Grades: {grades}")
    print(f"Average: {calculate_average():.1f}")
    print(f"Result: {get_result()}")


add_grade(90)
display_report()
