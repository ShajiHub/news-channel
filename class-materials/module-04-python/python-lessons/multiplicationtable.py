

#continue break

for n in range(10):
    if n == 4:
        continue
    print(n)

print('-------------')

for n in range(10):
    if n == 4:
        break
    print(n)   

#nested loop
i = 0
j = 1
while i < 10:
    
    while j < 11:
        print (i, j)
        j+=1
    i+=1
print('\n***********************')
print('Multiplication tables')
print('***********************\n')
i = 0
while i < 10:
    j= 1 
    print(f'Table {i}')
    while j < 11:
        print (i,'*', j ,'=', i*j)
        j+=1
    i+=1




