# 03 Pet Care - Procedural Version
# Task: Refactor this program into an object-oriented version.
# Suggested class: Pet

pet_name = "Milo"
pet_type = "dog"
hunger = 6
energy = 5


def feed_pet():
    global hunger
    hunger -= 2
    if hunger < 0:
        hunger = 0
    print(f"{pet_name} has been fed.")


def play_with_pet():
    global hunger, energy
    if energy <= 1:
        print(f"{pet_name} is too tired to play.")
    else:
        energy -= 2
        hunger += 1
        print(f"You played with {pet_name}.")


def sleep():
    global energy
    energy += 3
    if energy > 10:
        energy = 10
    print(f"{pet_name} had a sleep.")


def display_status():
    print(f"{pet_name} the {pet_type}")
    print(f"Hunger: {hunger}/10")
    print(f"Energy: {energy}/10")


display_status()
play_with_pet()
feed_pet()
sleep()
display_status()
