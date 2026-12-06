# import time

# seconds = int(input("Enter time in seconds: "))

# for i in range(seconds, 0, -1):
#     print(i)
#     time.sleep(1)

# print("Time's up!")

import time

seconds = int(input("Enter time in seconds: "))

for i in range(seconds, 0, -1):
    mins, secs = divmod(i, 60)
    timer = f'{mins:02d}:{secs:02d}'  # Format minutes and seconds
    print(f'\rTime remaining: {timer}', end='')  # Clear previous line
    time.sleep(1)

print("\nTime's up!")  # Print a new line when done

# Using divmod to divide a number by 60 and get both quotient and remainder
total_seconds = seconds

# divmod returns a tuple: (quotient, remainder)
minutes, seconds = divmod(total_seconds, 60)

# Output the result
print(f"{total_seconds} seconds is equal to {minutes} minute(s) and {seconds} second(s).")
# Output:

# 125 seconds is equal to 2 minute(s) and 5 second(s).

# Explanation:
# '{:02d}:{:02d}': This is a string with special format placeholders inside it:

# :02d is a format specifier for each number (in this case, minutes and seconds).
# {:02d}:

# :: Indicates that formatting is about to start.
# 02: Specifies that the number should be at least 2 digits long, and if it’s shorter, it will be padded with leading zeroes (0).
# d: Stands for "decimal" (integer). It tells Python that the value being formatted is an integer.
# .format(mins, secs):

# The format() method replaces the placeholders {} in the string with the values provided (in this case, mins and secs).
# mins: Represents the number of minutes.
# secs: Represents the number of seconds.