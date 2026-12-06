# To play sound in Python, you can use different libraries depending on your system and the type of sound file you want to play. One popular library is playsound, which is simple and can play .mp3 or .wav files. Here's how to use it:

# 1. Install the playsound library:
# pip install playsound

# 2. Play a sound file in Python:
# from playsound import playsound

# 3. Replace 'path_to_sound_file' with the actual path to your sound file
# playsound('path_to_sound_file.mp3')


from playsound import playsound

# Playing an mp3 sound file
playsound('example.mp3')
# You can use this in combination with a countdown or any other event where you want to play a sound after an action is completed.