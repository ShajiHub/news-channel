fname=input("Enter your name: ")
welcome_msg = "Welcome to python programming"

print("Hello", fname , "!", welcome_msg)# 1 space will be given before comma , 

print("Hello" + fname + "!" + welcome_msg)# no space will be given
print("Hello " + fname + " ! " + welcome_msg)

#older way of format print
print("Hello {} !, {}".format(fname,welcome_msg))

#newer way
print(f"Hello {fname}! {welcome_msg}")

