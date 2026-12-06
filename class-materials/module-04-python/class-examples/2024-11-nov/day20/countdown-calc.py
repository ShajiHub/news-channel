import time

seconds = int(input("Enter time in seconds : "))

for i in range(seconds, 0, -1):
    mins, secs = divmod(i,60)
    # https://labex.io/questions/how-to-use-format-specifiers-in-python-91
    timer = f'{mins:02d}:{secs:02d}'
    # https://www.toppr.com/guides/python-guide/questions/what-does-end-do-in-python/#:~:text=The%20end%20parameter%20in%20the,whitespace%20and%20not%20a%20newline.
    print(f"\r {timer}", end='') # \r carriage return
    time.sleep(1)
    # print(mins,secs)
print("\nTime's up")