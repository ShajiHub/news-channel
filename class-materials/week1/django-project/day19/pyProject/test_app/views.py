from django.shortcuts import render
from .models import contactModal
from .forms import contactForm

#for HttpResponse
from django.http import HttpResponse

# Create your views here.
# def home(request):
#     return HttpResponse("Hello, Django!")

def home(request):
    return render(request, 'pages/home.html')

# def contact(request):
#     return render(request, 'pages/contact.html')


def contact(request):
    if request.method == 'POST':
        submitted_form = contactForm(request.POST)
        if submitted_form.is_valid():
            userFirstName = submitted_form.cleaned_data['user_fname']
            userLastName = submitted_form.cleaned_data['user_lname']
            userEmail = submitted_form.cleaned_data['user_email']
            userSub = submitted_form.cleaned_data['user_sub']
            userMsg = submitted_form.cleaned_data['user_msg']

            contact_table = contactModal(db_contact_fname=userFirstName,db_contact_lname=userLastName,db_contact_email=userEmail,db_contact_sub=userSub,db_contact_msg=userMsg)
            contact_table.save()
            msg = "Thanks for contacting us. we will reach you soon!"
            cForm = contactForm
            return render(request, "pages/contact.html",{'contactForm':cForm, 'Message':msg})
    else:
        cForm = contactForm
        return render(request, 'pages/contact.html',{'contactForm':cForm})

def signup(request):
    return render(request, 'pages/signup.html')