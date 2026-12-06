import random

  
rand_choice = random.choice(['win','lose','draw'])
print (rand_choice) 

#in float
print(random.random())


print("A random number between 1 and 9 excluding 9 is : ")
print(random.randrange(1, 9))
#with skip
print("A random number between 1 and 9 with skip 3 is : ")
print(random.randrange(1, 9, 3))
print("Print all random number between 1 and 9 is : ")
print(random.randint(1, 9))


print ("\n\n\n")

addRand = 0

m = int(input("Enter how many random numbers you need\n"))
average = 0
print ("\n")
print(m,"Random numbers:\n")
for i in range(m):
    randNum = random.randint(1, 9)
    print(randNum)
    addRand += randNum
    
average = addRand/m
print("\nAverage of " , m , " Random numbers:", average)

# create and print the first 20 prime numbers


print(random.randrange(0, 101, 2) )
    



