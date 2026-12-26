from django.shortcuts import render, redirect
from .models import Snack
from .forms import SnackForm
from django.contrib import messages

def add_snack(request):
    form = SnackForm()
    if request.method == "POST":
        form = SnackForm(request.POST , request.FILES)
        if form.is_valid():
            form.save()
            print("snack saved")
            messages.success(request , "Snack saved successfully")
            return redirect("snack_list")
        else:
            print("snack is not saved")
            messages.error(request , "Snack details are not valid")
    return render(request, "snack_form.html",{"form":form})

def snack_list(request):
    snacks = Snack.objects.all()
    return render(request , "snack_list.html" , {"snacks":snacks})