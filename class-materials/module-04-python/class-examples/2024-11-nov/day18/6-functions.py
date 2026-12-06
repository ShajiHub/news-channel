#pre defined funtions
import random

#global variables
first_name = "John"
last_name = "Doe"

a=200
b=100
c=600
# function function_name(){

# }

def print_name():
    print(f"Welcome to your profile {first_name} {last_name}!")
   


# function call

print_name()
print("------------------------------------")
# how indentation work with mutiple structure
def print_and_finding_greatest_value():
    print(f"Welcome to your profile {first_name} {last_name}!")
    if a>b and a>c:
        print("a is biggest")
    elif b>a and b>c:
        print("b is biggest")
    else:
        print("c is bigger")
    print("Control came out of if structure")

print_and_finding_greatest_value()

print("Control came out after function execution")

#using random

print(random.random())

random_choice = random.choice(["rock","paper","scissors"])

print(random_choice)
