candidates = {"Alice": 0, "Bob": 0, "Charlie": 0}

while True:
    vote = input("Enter the name of the candidate you want to vote for (or 'exit' to finish voting): ")

    if vote == "exit":
        break
    elif vote in candidates:
        candidates[vote] += 1
        # print(candidates[vote])
        # print(candidates["Alice"])
        print(f"Thank you for voting for {vote}.")
    else:
        print("Invalid candidate.")

# Find the winner
winner = max(candidates, key=candidates.get)
print(f"\nThe winner is {winner} with {candidates[winner]} votes.")


# A dictionary in Python is a collection of key-value pairs, where each key is unique, and it maps to a specific value. Dictionaries are unordered (before Python 3.7) but maintain insertion order from Python 3.7 onwards.

# my_dict = {"name": "Alice", "age": 25, "city": "New York"}
# Keys: "name", "age", "city"
# Values: "Alice", 25, "New York"

# Dictionary with Different Data Types

# complex_dict = {
#     "name": "Alice",
#     "age": 25,
#     "hobbies": ["reading", "cycling"],
#     "education": {"degree": "BSc", "field": "Computer Science"}
# }