# 04 Library Book - Procedural Version
# Task: Refactor this program into an object-oriented version.
# Suggested class: Book

book_title = "Nineteen Eighty-Four"
author = "George Orwell"
is_borrowed = False
borrower = ""


def borrow_book(student_name):
    global is_borrowed, borrower
    if is_borrowed:
        print("This book is already borrowed.")
    else:
        is_borrowed = True
        borrower = student_name
        print(f"{book_title} has been borrowed by {student_name}.")


def return_book():
    global is_borrowed, borrower
    if not is_borrowed:
        print("This book was not borrowed.")
    else:
        print(f"{book_title} has been returned by {borrower}.")
        is_borrowed = False
        borrower = ""


def display_book():
    print(f"Title: {book_title}")
    print(f"Author: {author}")
    if is_borrowed:
        print(f"Status: borrowed by {borrower}")
    else:
        print("Status: available")


display_book()
borrow_book("Sam")
borrow_book("Ella")
return_book()
display_book()
