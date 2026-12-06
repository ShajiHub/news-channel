from django import forms

class contactForm(forms.Form):
    contact_fname = forms.CharField(label="First name", label_suffix="", widget=forms.TextInput(attrs={'placeholder':'Enter your first name...','class':'form-control mt-3 mb-3 p-2','style':'width:800px;margin:auto;'}) )
    contact_lname = forms.CharField(label="last name", label_suffix="", widget=forms.TextInput(attrs={'placeholder':'Enter your last name...','class':'form-control mt-3 mb-3 p-2','style':'width:800px;margin:auto;'}) )
    contact_email = forms.CharField(label="Email", label_suffix="", widget=forms.EmailInput(attrs={'placeholder':'Enter your email...','class':'form-control mt-3 mb-3 p-2','style':'width:800px;margin:auto;'}) )
    contact_sub = forms.CharField(label="Sub", label_suffix="", widget=forms.TextInput(attrs={'placeholder':'Enter your sub...','class':'form-control mt-3 mb-3 p-2','style':'width:800px;margin:auto;'}) )
    contact_msg = forms.CharField(label="Message", label_suffix="", widget=forms.Textarea(attrs={'placeholder':'Enter your message...','rows':6, 'cols':50,'class':'form-control mt-3 mb-3 p-2','style':'width:800px;margin:auto;'}) )



# https://getbootstrap.com/docs/4.0/utilities/spacing/
# class contactForm(forms.Form):
#     contact_fname = forms.CharField(max_length=50, label="Enter your First name" )
#     contact_lname = forms.CharField(max_length=50, label="Enter your Last name")
#     contact_email = forms.CharField(max_length=50, label="Enter your Email")
#     contact_sub = forms.CharField(max_length=50, label="sub")
#     contact_msg = forms.CharField(max_length=300,widget=forms.Textarea(attrs={'cols': 100, 'rows':6}), label="Enter your msg")