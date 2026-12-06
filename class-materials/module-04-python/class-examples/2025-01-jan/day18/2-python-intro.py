#control flow - if else statements

a = 65
b = 60
c = 89

# if(a>b){
#     console.log("A is bigger")
# }


if a>b:
    print("a is bigger")
    print("This when the condition goes true")
else:
    print("b is bigger")
    print("This when the condition goes false")


x = 100
y = 200
print("X value is:",x)

#Logical AND - and - both conditions has to satisfy
if a > b and a > c:
    print("a is bigger")
elif b > a and b > c:
    print("b is bigger")    
else:
    print("c is bigger")

#Logical OR - or - any one condition has to satisfy
if a > b or a > c:
    print("a is bigger")
    print("It will satisfy when any condition works")

#comparison operators == <= >= < > ===

#Logical NOT - not or !

if x==y:
    print("Both are equal")

if not(x==y):
    print("Both are not equal")

if x!=y:
    print("Both are not equal")

#nested if
if a > b and a > c:
    print("a is bigger")
    if not(x==y):
        print("Both are not equal")
    else:
        print("Both are not equal")
elif b > a and b > c:
    print("b is bigger")    
else:
    print("c is bigger")