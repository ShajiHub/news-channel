#pre defined module
import random
import math

print(random.random())
print(math.ceil(random.random()))

#user defined module
import sampledata

print("Calculate Area of circle")

A = sampledata.PI * (sampledata.RADIUS * sampledata.RADIUS)
print(f"Area of circle: {A}")
print("Welcome message from module")
sampledata.sample_function()