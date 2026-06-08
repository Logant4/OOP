# 04 Library Book - OOP Solution

class Book:
    def __init__(self, title, author):
        self.title = title
        self.author = author
        self.is_borrowed = False
        self.borrower = ""

    def borrow(self, student_name):
        if self.is_borrowed:
            print("This book is already borrowed.")
        else:
            self.is_borrowed = True
            self.borrower = student_name
            print(f"{self.title} has been borrowed by {student_name}.")

    def return_book(self):
        if not self.is_borrowed:
            print("This book was not borrowed.")
        else:
            print(f"{self.title} has been returned by {self.borrower}.")
            self.is_borrowed = False
            self.borrower = ""

    def display(self):
        print(f"Title: {self.title}")
        print(f"Author: {self.author}")
        if self.is_borrowed:
            print(f"Status: borrowed by {self.borrower}")
        else:
            print("Status: available")


book = Book("Nineteen Eighty-Four", "George Orwell")
book.display()
book.borrow("Sam")
book.borrow("Ella")
book.return_book()
book.display()
