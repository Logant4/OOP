# 03 Pet Care - OOP Solution

class Pet:
    def __init__(self, name, pet_type, hunger, energy):
        self.name = name
        self.pet_type = pet_type
        self.hunger = hunger
        self.energy = energy

    def feed(self):
        self.hunger -= 2
        if self.hunger < 0:
            self.hunger = 0
        print(f"{self.name} has been fed.")

    def play(self):
        if self.energy <= 1:
            print(f"{self.name} is too tired to play.")
        else:
            self.energy -= 2
            self.hunger += 1
            print(f"You played with {self.name}.")

    def sleep(self):
        self.energy += 3
        if self.energy > 10:
            self.energy = 10
        print(f"{self.name} had a sleep.")

    def display_status(self):
        print(f"{self.name} the {self.pet_type}")
        print(f"Hunger: {self.hunger}/10")
        print(f"Energy: {self.energy}/10")


pet = Pet("Milo", "dog", 6, 5)
pet.display_status()
pet.play()
pet.feed()
pet.sleep()
pet.display_status()
