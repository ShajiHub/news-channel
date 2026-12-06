country = "Canada"

# print(country[0])
# print(country[1])
# print(country[2])

# for(let i=0; i<=20; i++){

# }
# increment by 1 will happen by default
for x in country:
    print(x) #print as character

cars = ["Aston Martin","Honda","BMW","Toyota"]
print(cars[0])

print('---------')

for car_name in cars:
    print(car_name) #print as string

print('---------skip content using continue')
for car_name in cars:
    if car_name == "BMW":
        continue
    print(car_name)


print('---------abort using break')
for car_name in cars:
    if car_name == "BMW":
        break
    print(car_name)

print("Print values in ascending order")
for x in range(5): # 0 1 2 3 4 excludes 5
    print(x)

print("Print values in controlled range")
for x in range(5,15): # 5 6 7... excludes 15
    print(x)

print("Adding skip")
#(let i=0; i<=20; i+=2)
#range(0,20,2)
for x in range(5,15,2): # 5 6 7... excludes 15
    print(x)