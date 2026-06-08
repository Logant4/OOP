# 05 Game Character - OOP Solution

class GameCharacter:
    def __init__(self, name, character_class):
        self.name = name
        self.character_class = character_class
        self.health = 100
        self.level = 1
        self.experience = 0

    def take_damage(self, amount):
        self.health -= amount
        if self.health < 0:
            self.health = 0
        print(f"{self.name} took {amount} damage.")

    def gain_experience(self, amount):
        self.experience += amount
        print(f"{self.name} gained {amount} XP.")
        if self.experience >= 100:
            self.level += 1
            self.experience -= 100
            print(f"{self.name} levelled up to level {self.level}!")

    def heal(self, amount):
        self.health += amount
        if self.health > 100:
            self.health = 100
        print(f"{self.name} healed by {amount}.")

    def display_character(self):
        print(f"Name: {self.name}")
        print(f"Class: {self.character_class}")
        print(f"Health: {self.health}/100")
        print(f"Level: {self.level}")
        print(f"XP: {self.experience}/100")


character = GameCharacter("Rook", "Warrior")
character.display_character()
character.take_damage(35)
character.gain_experience(60)
character.gain_experience(50)
character.heal(20)
character.display_character()
