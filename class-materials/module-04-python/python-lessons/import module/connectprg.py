import sampdata

# this is the connectprg.py file that you have included in your program 

# you can access the constants from the file.

print(sampdata.COMPANY_NAME)

print(sampdata.COMPANY_LOC)


HOURLY_SALARY = 35
SOCIAL_SECURITY_TAX_RATE = 0.04
FEDERAL_TAX_RATE = 0.10


def compute_net_salary(hours):
    print("Net Salary",hours * HOURLY_SALARY* (1 - (SOCIAL_SECURITY_TAX_RATE + FEDERAL_TAX_RATE)))

compute_net_salary(4)
