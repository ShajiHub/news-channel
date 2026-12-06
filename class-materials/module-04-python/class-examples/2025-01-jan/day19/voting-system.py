candidates = {"Alice": 0, "Bob":0, "Chen":0, "Dana":0, "Eli":0, "Farah":0}
# fruits = ["apple","banana","cherry"]
#fruits[0]
# print(candidates["Alice"])
print("Candidate names: Alice, Bob, Chen, Dana, Eli, Farah")
while True:
    voter_name = input("Enter candidate name or type exit when voter is done :")

    if voter_name == "exit":
        break
    elif voter_name in candidates:
        candidates[voter_name] +=1 #value incremeted for candidate key
        print(f"Thanks for voter{voter_name}")
    else:
        print("Enter the right candidate")

candidate_won = max(candidates, key=candidates.get)
#The max() function is used to find the candidate with the highest number of votes.
print(f"\nThe candidate who won is {candidate_won} with {candidates[candidate_won] }votes")

#max(candidates, key=candidates.get)
# candidates that contains candidate names(keys) and the values are votes
# key=candidates.get find the maximum by comparing the keys
# candidates.get it returns the value associated with the vote count


# max(candidates, key=candidates.get):

# candidates is the dictionary that contains the candidates' names as keys and their votes as values.
# The key=candidates.get argument specifies that Python should use the values (number of votes) to determine the maximum, rather than the default behavior, which would be to compare the keys (candidate names).
# candidates.get is a method that returns the value associated with a key (the number of votes for a candidate).
# So, max() iterates through the dictionary, retrieves the vote count using candidates.get, and returns the candidate with the highest vote count.