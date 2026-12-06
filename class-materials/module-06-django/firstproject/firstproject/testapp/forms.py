from django import forms
# from django.forms import TextInput, EmailInput

class contactForm(forms.Form):
   
    contact_fname = forms.CharField(label='First Name ',label_suffix="",widget=forms.TextInput(attrs={'placeholder': 'Enter your first name...', 'class': 'form-control'}))
    contact_lname = forms.CharField(label='Last Name ',label_suffix="",widget=forms.TextInput(attrs={'placeholder': 'Enter your last name...', 'class': 'form-control'}))
    contact_email = forms.CharField(label='Email ',label_suffix="", widget=forms.EmailInput(attrs={'placeholder': 'Enter your email...',  'class': 'form-control'}))
    contact_sub = forms.CharField(label='Sub ',label_suffix="" ,widget=forms.TextInput(attrs={'placeholder': 'Subject...',  'class': 'form-control'}))
    contact_msg =forms.CharField(label='Message',label_suffix="", widget=forms.Textarea(attrs={'placeholder': 'Your msg...', 'rows': 6, 'cols': 70, 'class': 'form-control'}))

class clientForm(forms.Form):
   
    client_eligible = forms.CharField(label='Are you a Newcomer youth(landed immigrant or Refugee) between the age 15 to 30? ',required=True,label_suffix="",widget=forms.TextInput(attrs={'placeholder': 'Type yes or no......', 'style': 'width: 580px;'}))
    client_fname = forms.CharField(label='First Name ',required=True,label_suffix="",widget=forms.TextInput(attrs={'placeholder': 'Enter your First name...', 'style': 'width: 580px;'}))
    client_lname = forms.CharField(label='Last Name ',required=True,label_suffix="",widget=forms.TextInput(attrs={'placeholder': 'Enter your last name...', 'style': 'width: 580px;'}))
    client_email = forms.CharField(label='Email ',required=True,label_suffix="", widget=forms.EmailInput(attrs={'placeholder': 'Enter your email...', 'style': 'width: 580px;'}))
    client_phone = forms.CharField(label='Phone no ',required=True,label_suffix="",widget=forms.TextInput(attrs={'placeholder': 'Enter your Phone no...', 'style': 'width: 580px;'}))
    client_consent = forms.CharField(label='Would you like to be contacted about the Youth employment and skill strategy program?? ',required=True,label_suffix="" ,widget=forms.TextInput(attrs={'placeholder': 'Type yes or no...', 'style': 'width: 580px;'}))
   

class updateForm(forms.Form):
   
    contact_update_fname = forms.CharField(label='First Name ',label_suffix="",widget=forms.TextInput(attrs={'placeholder': 'Enter your first name...', 'class': 'form-control'}))
    contact_update_lname = forms.CharField(label='Last Name ',label_suffix="",widget=forms.TextInput(attrs={'placeholder': 'Enter your last name...', 'class': 'form-control'}))
    contact_update_email = forms.CharField(label='Email ',label_suffix="", widget=forms.EmailInput(attrs={'placeholder': 'Enter your email...', 'class': 'form-control'}))
    contact_update_new_email = forms.CharField(label='Enter new Email ',label_suffix="", widget=forms.EmailInput(attrs={'placeholder': 'Enter your new email...', 'class': 'form-control'}))
    

# label=mark_safe('my label<br />next line'


# Another way
#     contact_lname = forms.CharField(max_length=50, label='Enter your Last Name ', label_suffix="")
#     contact_email = forms.CharField(max_length=100, label='Enter your Email ', widget=forms.EmailInput, label_suffix="")
#     contact_sub = forms.CharField(max_length=50, label_suffix="", label='Sub ')
#     contact_msg = forms.CharField(max_length=1000,widget=forms.Textarea(attrs={'cols': '100', 'rows': '5'}), label_suffix="", label='Type your msg...   ')
# widget=forms.PasswordInput()