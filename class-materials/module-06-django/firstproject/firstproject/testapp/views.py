from django.shortcuts import render
# from django.shortcuts import render, redirect
from django.http import HttpResponse
from .forms import contactForm, clientForm, updateForm
from .models import ContactModel,ClientModel
# from django.core.mail import send_mail
from django.core import serializers
import json

# def home(request):
#     return HttpResponse("Hello, Django!")

# Create your views here.
def home(request):
    return render(request, 'pages/home.html')
    
def about(request):
    return render(request, "pages/about.html")
    
def gallery(request):
    return render(request, "pages/gallery.html")
    
def enroll(request):
   if request.method == 'POST':
       submitted_form = clientForm(request.POST)
       if submitted_form.is_valid():
          clientEligible = submitted_form.cleaned_data['client_eligible']
          clientFirstName = submitted_form.cleaned_data['client_fname']
          clientLastName = submitted_form.cleaned_data['client_lname']
          clientEmail = submitted_form.cleaned_data['client_email']
          clientPhone= submitted_form.cleaned_data['client_phone']
          clientConsent= submitted_form.cleaned_data['client_consent']
          client_table = ClientModel(db_client_eligible = clientEligible, db_client_firstname = clientFirstName, db_client_lastname = clientLastName, db_client_email = clientEmail, db_client_phone = clientPhone, db_client_consent = clientConsent)
          client_table .save()
          
          msg = "Information sent!!!" 
          clform = clientForm() 
          return render(request, "pages/enroll.html", {'clientForm' : clform, 'Message' : msg})
   else:       
       clform = clientForm() 
       return render(request, "pages/enroll.html", {'clientForm' : clform})



def contact(request):
   if request.method == 'POST':
       submitted_form = contactForm(request.POST)
       if submitted_form.is_valid():
          contactFirstName = submitted_form.cleaned_data['contact_fname']
          contactLastName = submitted_form.cleaned_data['contact_lname']
          contactEmail = submitted_form.cleaned_data['contact_email']
          contactSub = submitted_form.cleaned_data['contact_sub']
          contactMsg= submitted_form.cleaned_data['contact_msg']
        #   send_mail(contactSub, contactMsg, contactEmail, ['you@example.com'], fail_silently=False,)
          contact_table = ContactModel(db_contact_firstname = contactFirstName, db_contact_lastname = contactLastName, db_contact_email = contactEmail, db_contact_sub = contactSub, db_contact_msg = contactMsg)
          contact_table .save()
          
          msg = "Message sent!!!" 
          cform = contactForm() 
          return render(request, "pages/contact.html", {'contactForm' : cform, 'Message' : msg})
   else:       
       cform = contactForm() 
       return render(request, "pages/contact.html", {'contactForm' : cform})


def update_contact(request):

   if request.method == 'POST':
       submitted_update_form = updateForm(request.POST)
      
       if submitted_update_form.is_valid():
          #previous email
          received_email = submitted_update_form.cleaned_data['contact_update_email']
          #new info
          new_email = submitted_update_form.cleaned_data['contact_update_new_email']
          new_fname = submitted_update_form.cleaned_data['contact_update_fname']
          new_lname = submitted_update_form.cleaned_data['contact_update_lname']  
          #gather information based on previous email  
          contact_detail= ContactModel.objects.filter(db_contact_email=received_email)
          #for more than one search result use filter instead of get as above and for to change all the results received as below
          for object in contact_detail:
             object.db_contact_firstname = new_fname
             object.db_contact_lastname = new_lname
             object.db_contact_email = new_email
             object.save()
        
          msg = "name updated!!!" 
          uform = updateForm() 
          return render(request, "pages/update_contact.html", {'updateForm' : uform, 'Message' : msg})
   else:       
       uform = updateForm() 
       return render(request, "pages/update_contact.html", {'updateForm' : uform})