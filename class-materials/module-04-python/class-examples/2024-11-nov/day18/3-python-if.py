a=200
b=100
c=600

# if(a>b){
#     console.log("a");
# }

if a>b:
    print(a)

print("Control came out of if loop")

if a>b:
    print(a)
else:
    print(b)

# greatest of 3
# conditional operators
# logical AND,OR,NOT and or not 

if a>b and a>c:
    print("a is biggest")
elif b>a and b>c:
    print("b is biggest")
else:
    print("c is bigger")

print("Control came out of if structure")


# logical OR - or 
if a>b or a>c:
    print("a is biggest")

#logical not
if a!=b:
    print("Both are not equal")

if not(a==b):
    print("Both are not equal")