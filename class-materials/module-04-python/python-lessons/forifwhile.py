for x in range(10):
  print(x)
print('************')

for x in range(10,20):
  print(x)
print('************')

for x in range(10,20):
  print(x+1)
print('************')

#List of 10 even numbers
oddNum=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]

for num in oddNum:
  if num%2 == 0:
    print (num)  

#List of even numbers
max=int(input("Maximum value"))
for num in range(max):
  if num%2 == 0:
    print (num)  

    #List of odd numbers


max=int(input("Maximun value"))
for num in range(max):
  if num%2 != 0:
    print (num)  

    #while
max=int(input("Maximun value"))
i=0
while i<max:
    if i%2 != 0:
      print (i)  
    i+=1