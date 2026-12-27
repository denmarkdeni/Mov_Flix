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

def update_snack(request, id):
    snack = Snack.objects.get(pk=id)
    form = SnackForm(instance=snack)
    if request.method == "POST":
        form = SnackForm(request.POST, request.FILES , instance=snack)
        if form.is_valid():
            form.save()
            print("snack updated")
            messages.success(request , "Snack updated successfully")
            return redirect("snack_list")
        else:
            print("snack is not updated")
            messages.error(request , "Snack details are not valid")
    return render(request,"snack_update.html",{'form':form})

def delete_snack(request , id):
    snack = Snack.objects.get(pk=id)
    snack.delete()
    messages.success(request , f"{snack.name} deleted")
    return redirect("snack_list")

from rest_framework.response import Response
from rest_framework.decorators import api_view
from .serializers import SnackSerializer

@api_view(["GET"])
def api_snacks_list(request):
    # data = {"name":"apple","price":70000}
    snacks = Snack.objects.all()
    res = SnackSerializer(snacks , many=True)
    return Response(res.data)

@api_view(["GET"])
def api_snack(request , id):
    snack = Snack.objects.get(pk=id)
    res = SnackSerializer(snack)
    return Response(res.data)