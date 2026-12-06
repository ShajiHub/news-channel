# 1. Install the playsound library:
# pip install playsound

# upgrade pip if needed
# python.exe -m pip install --upgrade pip
# upgrade wheel
# pip install --upgrade pip setuptools wheel
#
import time
from playsound import playsound
from datetime import datetime

# Function to print the countdown timer in a formatted way
def countdown(seconds):
    while seconds > 0:
        # Get the minutes and seconds using divmod
        mins, secs = divmod(seconds, 60)
        # Format time as MM:SS
        time_format = '{:02d}:{:02d}'.format(mins, secs)
        print(f"Time remaining: {time_format}", end='\r')
        time.sleep(1)
        seconds -= 1
    # Once the countdown finishes, play a sound
    print("Time's up!")
    playsound('../day15-python/python-programs/sound.mp3')  # Path to your sound file

# Example usage: setting a countdown for 10 seconds
if __name__ == "__main__":
    duration = int(input("Enter countdown time in seconds: "))
    countdown(duration)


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