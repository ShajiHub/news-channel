fname = "John"

print(fname[3])

print("printing individual characters using for")
# in python every string is a list/array
#type-specific use module array 
#for advanced and more powerful numerical operations you will module numPy arrays

for character in fname:
    print(character)

#with the list
fruits = ["apple","banana","cherry"]
for fruit in fruits:
    print(fruit)

#with range
for i in range(5):#range will start from 0 and excludes last number
    print(i)

#range with start,stop,step
print("range with start,stop,step")
for i in range(5,20,5):#it will exclude last number. in this case it is 20
    print(i)

#dictionary - collection of key-value pairs. each keyvalue is unique
my_dict = { "name":"John", "age":25,"city":"Scarborough"} 
print(my_dict.keys())
print(my_dict.values())
print(my_dict["name"])
#keys : "name","age","city"
#values: "John",25,"Scarborough"

#more than one value for same key
detailed_dict ={
    "name":"John", 
    "age":25,
    "hobbies": ["reading","cycling"],
    "education": ["degree","Masters","Diploma"],
    "city":"Scarborough"
}

print(detailed_dict["hobbies"][0])
detailed_dict["address"]="Leaside park"
print(detailed_dict)

#looping through the dictionary
for key,value in detailed_dict.items():
    print(f"{key} : {value}")