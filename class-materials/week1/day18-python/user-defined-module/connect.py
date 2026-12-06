#user defined module
#how to import

import sampledata

#pre defined module import

import math

def calculateNetSalary(hours):#parameters
    net_salary = hours * sampledata.HOURLY_SALARY * (1 - (sampledata.TAX_RATE +sampledata.FEDERAL_TAX))
    print("Net salary :", net_salary)

#predefined function call using and without using module names
print(max(23,55,67))
print(min(23,55,67))
print(math.sqrt(25))
print(math.ceil(20.3))
print(math.floor(20.6))

#function call
calculateNetSalary(40)
sampledata.some_msg()