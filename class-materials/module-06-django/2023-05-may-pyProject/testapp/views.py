from django.shortcuts import render

# Create your views here.
from django.http import HttpResponse
from .forms import contactForm
from .models import contactModel

# def home(request):
#     return HttpResponse("Hello, Django!")

def home(request):
    return render(request, 'pages/home.html')

def gallery(request):
    return render(request, 'pages/gallery.html')

# def contact(request):
#     return render(request, 'pages/contact.html')

# def contact(request):
#     cform=contactForm()
#     return render(request, 'pages/contact.html',{'contactForm' : cform})

def contact(request):
    if request.method == 'POST':
        submitted_form = contactForm(request.POST)
        if submitted_form.is_valid():
            contactFirstName = submitted_form.cleaned_data['contact_fname']
            contactLastName = submitted_form.cleaned_data['contact_lname']
            contactEmail = submitted_form.cleaned_data['contact_email']
            contactSub = submitted_form.cleaned_data['contact_sub']
            contactMsg = submitted_form.cleaned_data['contact_msg']
            contact_table = contactModel(db_contact_firstname=contactFirstName,db_contact_lastname= contactLastName,db_contact_email=contactEmail,db_contact_sub=contactSub,db_contact_msg=contactMsg)
            contact_table.save()
            msg = "Message Sent!!!"
            cform=contactForm()
            return render(request, "pages/contact.html",{'contactForm': cform, 'Message':msg})
    else:
        cform=contactForm()
        return render(request, 'pages/contact.html',{'contactForm' : cform})
   


 