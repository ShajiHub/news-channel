# readers_poll.py - NB News readers' poll (module 4, day 18)
# Readers vote for their favourite section until someone types "exit".
# Based on the voting system from class (Jan 2025 day 19, Mar 2025 day 18).
#
# Run it from the repository folder:   python python/readers_poll.py

sections = {"World": 0, "Sports": 0, "Entertainment": 0, "Lifestyle": 0}

print("NB News readers' poll")
print("Sections:", ", ".join(sections))

while True:
    vote = input("\nYour favourite section (or type exit): ").strip().title()

    if vote == "Exit":
        break
    elif vote in sections:
        sections[vote] += 1
        print(f"Thanks! {vote} now has {sections[vote]} vote(s).")
    else:
        print("Please type one of the section names.")

total = sum(sections.values())
if total == 0:
    print("\nNo votes yet.")
else:
    print(f"\nResults ({total} votes):")
    for name, count in sections.items():
        print(f"  {name:<14}{'#' * count} {count}")
    winner = max(sections, key=sections.get)
    print(f"\nReaders' favourite: {winner}")
