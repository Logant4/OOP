# 05 Game Character - Procedural Version
# Task: Refactor this program into an object-oriented version.
# Suggested class: GameCharacter

character_name = "Rook"
character_class = "Warrior"
health = 100
level = 1
experience = 0


def take_damage(amount):
    global health
    health -= amount
    if health < 0:
        health = 0
    print(f"{character_name} took {amount} damage.")


def gain_experience(amount):
    global experience, level
    experience += amount
    print(f"{character_name} gained {amount} XP.")
    if experience >= 100:
        level += 1
        experience -= 100
        print(f"{character_name} levelled up to level {level}!")


def heal(amount):
    global health
    health += amount
    if health > 100:
        health = 100
    print(f"{character_name} healed by {amount}.")


def display_character():
    print(f"Name: {character_name}")
    print(f"Class: {character_class}")
    print(f"Health: {health}/100")
    print(f"Level: {level}")
    print(f"XP: {experience}/100")


display_character()
take_damage(35)
gain_experience(60)
gain_experience(50)
heal(20)
display_character()
