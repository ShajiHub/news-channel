from django import forms

class contactForm(forms.Form):
    contact_fname= forms.CharField(label='First name', label_suffix="", widget=forms.TextInput(attrs={'placeholder':'Enter your first name...','class':'form-control p-2 mt-3 mb-3','style':'width:800px; margin:auto;'}))
    contact_lname= forms.CharField(label='Last name', label_suffix="", widget=forms.TextInput(attrs={'placeholder':'Enter your last name...','class':'form-control p-2 mt-3 mb-3','style':'width:800px; margin:auto;'}))
    contact_email= forms.CharField(label='Email', label_suffix="", widget=forms.EmailInput(attrs={'placeholder':'Enter your email...','class':'form-control p-2 mt-3 mb-3','style':'width:800px; margin:auto;'}))
    contact_sub= forms.CharField(label='Sub', label_suffix="", widget=forms.TextInput(attrs={'placeholder':'Enter your Subject..','class':'form-control p-2 mt-3 mb-3','style':'width:800px; margin:auto;'}))
    contact_msg= forms.CharField(label='Message', label_suffix="", widget=forms.Textarea(attrs={'placeholder':'Your msg...','rows':6,'cols':60,'class':'form-control p-2 mt-3 mb-3','style':'width:800px; margin:auto;'}))
    

# class contactForm(forms.Form):
#     contact_fname= forms.CharField(max_length=50, label="Enter your First Name ")
#     contact_lname= forms.CharField(max_length=50, label="Enter your last Name ")
#     contact_email= forms.CharField(max_length=50, label="Enter your last Name ")
#     contact_sub= forms.CharField(max_length=50, label="Enter your last Name ")
#     contact_msg= forms.CharField(max_length=1000,widget=forms.Textarea(attrs={'cols':'100','rows':'5'}) ,label="Enter your last Name ")
class loginForm(forms.Form):
    useremail = forms.CharField(max_length=100, label='Enter your Email', widget=forms.EmailInput)
    userpassword = forms.CharField(max_length=100, label='Enter your password', widget=forms.PasswordInput)