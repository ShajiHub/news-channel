country = "Canada"
#Every string in python is array

print(country[0])
print(country[1])
print(country[2])
print(country[3])


for x in country:
    print(x)# print as charaters

cars = ["Toyota","Hyundai","Honda"]
for n in cars:
    print(n)#print as strings
print("_______Example of continue__________")
for m in cars:
    if m == "Hyundai":
        continue # skip the result
    print(m)
print("_______________Example of break________")
for p in cars:
    if p =="Hyundai":
        break
    print(p)

print("------------------")
for x in range(5):#0 1 2 3 4 excludes 5
    print(x)
print("------------------")
for x in range(2,10):#2 3 4 5 6 7 8 9 excludes 10
    print(x)
print("--------Nested for----------")

#nested for


car_colors = ["Red", "Green","Yellow"]
car_names = ["Toyota","Hyundai","Honda"]

for i in car_colors:
    for j in car_names:
        print(i,j)

#casting
print("--------casting-------")
x = 10.5
print(x)
print(type(x))
y = int(x)
print(y)
print(type(y))
z = str(y)
print(z)
print(type(z))
m=20
print(float(m))