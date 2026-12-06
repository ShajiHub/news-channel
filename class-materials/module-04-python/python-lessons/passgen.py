import random

chars_for_password="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_"
new_password=""
print("Password generator")

password_length=input("Enter length of password needed: ")

p_length=int(password_length)

for passgen in range(p_length):
    new_password+=random.choice(chars_for_password)

print("Auto generated New Password: ", new_password)