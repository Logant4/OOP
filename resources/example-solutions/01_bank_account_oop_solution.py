# 01 Bank Account - OOP Solution

class BankAccount:
    def __init__(self, account_holder, balance):
        self.account_holder = account_holder
        self.__balance = balance

    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount
            print(f"Deposited £{amount:.2f}")
        else:
            print("Deposit amount must be positive.")

    def withdraw(self, amount):
        if amount <= 0:
            print("Withdrawal amount must be positive.")
        elif amount > self.__balance:
            print("Insufficient funds.")
        else:
            self.__balance -= amount
            print(f"Withdrew £{amount:.2f}")

    def display_balance(self):
        print(f"{self.account_holder}'s balance: £{self.__balance:.2f}")


account = BankAccount("Alex", 250.00)
print("Bank Account")
account.display_balance()
account.deposit(50)
account.withdraw(30)
account.withdraw(400)
account.display_balance()
