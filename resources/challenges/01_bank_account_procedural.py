# 01 Bank Account - Procedural Version
# Task: Refactor this program into an object-oriented version.
# Suggested class: BankAccount

account_holder = "Alex"
balance = 250.00


def deposit(amount):
    global balance
    if amount > 0:
        balance += amount
        print(f"Deposited £{amount:.2f}")
    else:
        print("Deposit amount must be positive.")


def withdraw(amount):
    global balance
    if amount <= 0:
        print("Withdrawal amount must be positive.")
    elif amount > balance:
        print("Insufficient funds.")
    else:
        balance -= amount
        print(f"Withdrew £{amount:.2f}")


def display_balance():
    print(f"{account_holder}'s balance: £{balance:.2f}")


print("Bank Account")
display_balance()
deposit(50)
withdraw(30)
withdraw(400)
display_balance()
