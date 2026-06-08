# 02 Student Grades - OOP Solution

class Student:
    def __init__(self, name, grades):
        self.name = name
        self.grades = grades

    def add_grade(self, grade):
        if 0 <= grade <= 100:
            self.grades.append(grade)
        else:
            print("Grade must be between 0 and 100.")

    def calculate_average(self):
        total = 0
        for grade in self.grades:
            total += grade
        return total / len(self.grades)

    def get_result(self):
        average = self.calculate_average()
        if average >= 70:
            return "Distinction"
        elif average >= 50:
            return "Pass"
        else:
            return "Fail"

    def display_report(self):
        print(f"Student: {self.name}")
        print(f"Grades: {self.grades}")
        print(f"Average: {self.calculate_average():.1f}")
        print(f"Result: {self.get_result()}")


student = Student("Priya", [72, 81, 68])
student.add_grade(90)
student.display_report()
