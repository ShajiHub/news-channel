candidates = {"Alice": 0, "Bob": 0, "Charlie": 0}

while True:
    vote = input("Enter the name of the candidate you want to vote for (or 'exit' to finish voting): ")

    if vote == "exit":
        break
    elif vote in candidates:
        candidates[vote] += 1
        print(f"Thank you for voting for {vote}.")
    else:
        print("Invalid candidate.")

# Find the winner
winner = max(candidates, key=candidates.get)
print(f"\nThe winner is {winner} with {candidates[winner]} votes.")
