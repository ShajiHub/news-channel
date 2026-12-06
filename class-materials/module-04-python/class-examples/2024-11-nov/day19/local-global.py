#global variable vs local variable

#global declaration
global_text ="This is global text"

def global_function():
    print(global_text)

def local_test_function():
    #scope of the variables ends within this function
    global_text = "This global value is changed within function"
    local_text = "This is a local variable created in function and will not be available outside the function"
    print("from local function: ",global_text)
    print("from local function: ",local_text)

global_function()
local_test_function()

print(global_text)
# print(local_text) this will not work
#NameError: name 'local_text' is not defined. Did you mean: 'global_text'?