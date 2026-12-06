
#Dice Program
import random
import os

def number_of_die():
  while True:
      try:
          number_of_dice = input('Number of dice: ')
          valid_entries = ['1','2','one', 'two']
          if number_of_dice not in valid_entries:
              raise ValueError('You cannot choose more than 1 die or 2 dice ')
          else:
              return number_of_dice
      except ValueError as err:
          print(err)


def roll_dice():
   min_val = 1
   max_val = 6
   roll_again = 'y'

   while roll_again.lower() == 'yes' or roll_again.lower() == 'y':
       
       os.system('cls' if os.name == 'nt' else 'clear')#clear screen in the terminal
       amount = number_of_die()

       if amount == '2' or amount == 'two':
           print('Rolling the dice...')
           dice_1 = random.randint(min_val, max_val)
           dice_2 = random.randint(min_val, max_val)

           print('The values are:')
           print('Dice One: ', dice_1)
           print('Dice Two: ', dice_2)
           print('Total: ', dice_1 + dice_2)

           roll_again = input('Roll Again? ')
       else:
           print('Rolling the die...')
           dice_1 = random.randint(min_val, max_val)
        #    print(f'The value is: {dice_1}')
        #    print("The value is:",dice_1)
           print("The value is: {}".format(dice_1))
        
           roll_again = input('Roll Again? ')


if __name__ == '__main__':
   roll_dice()