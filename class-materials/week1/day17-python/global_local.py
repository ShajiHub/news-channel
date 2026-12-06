#global variable vs local variable

# global declaration
global_text = "this is global text"

def global_function():
    print(global_text)

def local_test_function():
     # scope of these local variables ends with this function
    global_text="this is changed global text"
    local_text = "this is the local test message"
    c=100
    print(global_text)
    print(local_text)
    print(c)

global_function()
print("--------------")
local_test_function()
print("***************")
print(global_text)

# print(c)

