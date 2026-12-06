
amount = float(input("Enter the deposit amount: "))
months = float(input("Enter the no.of months: "))
interest = float(10)




def calcInterest(amount,months):
    if months<=3:
      print("Amount with interest for 3 months deposit:")
      #Where: A = P(1 + rt)
      #https://www.calculatorsoup.com/calculators/financial/simple-interest-plus-principal-calculator.php
      interest = amount * (1 + (1.5/100) * months)
      #interest = (months / 12) * (1.5 / 100) * amount
      print ("$" , "{:.2f}".format(interest))
    elif months > 3 and months <= 8:
      print("Amount with interest for 3 months - 8 months deposit") 
      interest = amount * (1 + (2/100) * months)
      print ("$" , "{:.2f}".format(interest))
    elif months > 8 and months <= 12:
     print("Amount with interest for for 8 months - 12 months deposit")
     interest = amount * (1 + (2.5/100) * months)
    # interest = (months / 12) * (2.5 / 100) * amount
     print ("$" , round(interest, 2))
    else:
      print("Amount with interest for more than 12 months deposit ")
      #https://www.cuemath.com/monthly-compound-interest-formula/
      #https://www.thecalculatorsite.com/articles/finance/compound-interest-formula.php
      #CI = P(1 + (r/12) )12t - P
      years = months / 12
     #interest = amount * pow((1 + (2.5/100)/12),(12*years)) 
      interest = amount * pow((1 + 2.5/12),(years)) 
      print ("$" , round(interest, 2))
     
calcInterest(amount,months)

    
    