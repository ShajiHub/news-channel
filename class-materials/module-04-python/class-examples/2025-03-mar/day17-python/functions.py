#function: reusable code(block of code) - avoid repetition
# pre defined
import random

print(random.random())
print(random.randint(1,5)) #includes 5
print(random.randrange(1,6)) #excludes 6

system_choice = random.choice(["Rock","Paper","Scissor"])
user_choice = input('Enter your choice - "Rock","Paper","Scissor"')
print("System chose", system_choice)
if(system_choice.lower() == "paper") and (user_choice.lower()=="rock"):
    print("system won")
else:
    print("user won")


# user defined

# function function_name(){

# }

# function_name = () => {
    
# }

def print_msg():
    print("Welcome to function learning")

# function call
print_msg()

#function with parameters
def print_msg_with_name(first_name):#parameter
    print("Welcome to function learning - ", first_name)

# function call
print_msg_with_name("Alice")#argument
print_msg_with_name("Gus")


#function with return type
#results to be stored and used later
def totalMarks(mark1,mark2,mark3):
    return mark1+mark2+mark3

print("The total marks are",totalMarks(80,90,78))