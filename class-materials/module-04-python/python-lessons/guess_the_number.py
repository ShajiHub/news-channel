
import random

list_of_guess = []

def progress():
  if not list_of_guess:
      print('\nNo Points yet!!! Please make your guess!!!\n')
  else:
      print(f'Your best is {min(list_of_guess)} attempts to guess\n')
      

def begin_game():
   guess = 0
   rand_num = random.randint(1, 20)
  
   print(rand_num)
   print('\nWelcome to the guess game!!!\n')
   name = input('What is your name?\n ')
   play_game = input(f'Hi, {name}, Like to play the guess game? Type(Yes/No):')

   if play_game.lower() != 'yes':
     exit()
   else:
     progress()  

   while play_game.lower() == 'yes':
       print('Your turn')
       try:
           user_input = int(input('Guess between 1 and 20: '))
           if user_input < 1 or user_input > 20:
               raise ValueError('Please guess a number between 1-20\n')

           guess += 1
           list_of_guess.append(guess)

           if user_input == rand_num:
               print('Yayyy! You got it!')
               print(f'You did {guess} guess(es)')
               play_game = input(
                   'Would you like to play again? (Enter Yes/No): ')
               if play_game.lower() != 'yes':
                   print('See you soon!!!')
                   break
               else:
                   guess = 0
                   rand_num = random.randint(1, 20)
                   progress()
                   continue
           else:
               if user_input > rand_num:
                   print('My guess is lower than yours')
               elif user_input < rand_num:
                    print('My guess is higher than yours')

       except ValueError as err:
           print('\nNot a valid number!!! Try again...')
           print(err)


if __name__ == '__main__':
   begin_game()
   
