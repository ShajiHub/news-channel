#pre defined function
import random

print(random.random())
print(random.randint(1,6)) # includes the 6
print(random.randrange(1,6)) # excludes the 6

random_choice = random.choice(["Rock","Paper","Scissor"])

user_choice = input("Enter your choice: ")

print("User choice: ", user_choice.lower())
print("System choice: ", random_choice.lower())

# if(random_choice.capitalize() == "Paper") and(user_choice.capitalize()=="Rock"):
if(random_choice.lower() == "paper") and (user_choice.lower()=="rock"):
    print("System won")
else:
    print("User won")

# user defined

def print_msg():
    print("End of today's class")

print_msg()