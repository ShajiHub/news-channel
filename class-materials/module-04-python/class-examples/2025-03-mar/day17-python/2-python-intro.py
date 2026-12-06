#control flow - if else statement

a = 85
b = 40
c = 37


# if (a>b){
#     console.log("A is bigger");
# }

if a>b:
 print('A is bigger')
 print('This will be executed only if A is bigger')
else:
 print('B is bigger')

 # logical - and, or not
if a>b and a>b:
   print('A is bigger')
elif b>a and b>c:
   print('B is bigger')
else:
   print('C is bigger')

#not

if(a==b):
  print("Both are equal")

if not(a==b):
  print("Both are not equal")

if (a!=b):
  print("Both are not equal")


#nested if
if a>b and a>b:
   print('A is bigger')
   if a>80:
     print("Grade A")
   elif a>60:
     print("Grade B") 
   else:
     print("Grade C")   
elif b>a and b>c:
   print('B is bigger')
else:
   print('C is bigger')

#more nested

if a>b and a>b:
   print('A is bigger')
   if a>80:
     print("Grade A")
     grade = "A"
     if(grade == "A"):
       print("He got distinction")
   elif a>60:
     print("Grade B") 
   else:
     print("Grade C")   
elif b>a and b>c:
   print('B is bigger')
else:
   print('C is bigger')