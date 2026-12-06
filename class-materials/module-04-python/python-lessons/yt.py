import pywhatkit

#install in terminal
# python -m pip install pywhatkit

try:
    vid=input("Enter video name")
    pywhatkit.playonyt(vid)
    print("video successfully played")
except:
    print("video not played")
