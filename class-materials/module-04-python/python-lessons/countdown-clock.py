
#Timer program

import time

def countdown(user_input_in_seconds):
   while user_input_in_seconds >= 0:
       mins, secs = divmod(user_input_in_seconds, 60)
       timer = '{:02d}:{:02d}'.format(mins, secs)
       print(timer, end='\r')
       time.sleep(1)
       user_input_in_seconds -= 1
   print('Your timer is over!')



user_input_in_seconds = int(input("Enter a time in seconds: "))
countdown(user_input_in_seconds)


# if __name__ == '__main__':
#    user_input_in_seconds = int(input("Enter a time in seconds: "))
#    countdown(user_input_in_seconds)

#The divmod() is part of python’s standard library which takes two numbers as parameters and gives the quotient and remainder of their division as a tuple.
#print("25 and 5 give:",divmod(25,5))
#25 and 5 give: (5, 0)
# m = 12
# n = 4
# quotient,remainder = divmod(m,n)
# print(quotient)
# print(remainder)
# if (remainder==0):
#    print(m,' is divisible by ',n)
# else:
#    print(m,' is not divisible by ',n)