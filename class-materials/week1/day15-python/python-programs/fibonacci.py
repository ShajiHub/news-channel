# Get number of terms from user
n = int(input("How many terms? "))

# First two terms
a, b = 0, 1
count = 0

# Check if the number of terms is valid
if n <= 0:
    print("Please enter a positive integer")
elif n == 1:
    print(f"Fibonacci sequence up to {n}: {a}")
else:
    print("Fibonacci sequence:")
    while count < n:
        print(a)
        # Update values
        nth = a + b
        a = b
        b = nth
        count += 1
