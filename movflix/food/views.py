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
from rest_framework.decorators import api_view , parser_classes
from rest_framework.parsers import FormParser , MultiPartParser
from .serializers import SnackSerializer
from rest_framework import status

@api_view(["GET"])
def api_snacks_list(request):
    # data = {"name":"apple","price":70000}
    snacks = Snack.objects.all()
    print(snacks)
    res = SnackSerializer(snacks , many=True)
    return Response(res.data)

@api_view(["GET"])
def api_snack(request , id):
    snack = Snack.objects.get(pk=id)
    res = SnackSerializer(snack)
    return Response(res.data)

@api_view(["POST"])
@parser_classes([FormParser, MultiPartParser])
def api_add_snack(request):
    try:
        snack_object = SnackSerializer(data = request.data)
        if snack_object.is_valid():
            snack_object.save()
            return Response(snack_object.data , status = status.HTTP_201_CREATED)
        else:
            return Response(snack_object.errors , status = status.HTTP_400_BAD_REQUEST)
    except Exception as e:
        return Response({"error" : str(e)})

@api_view(["PUT","PATCH"])
@parser_classes([FormParser, MultiPartParser])
def api_update_snack(request , pk):
    snack = Snack.objects.get(id=pk)
    snack_object = SnackSerializer(snack , data = request.data , partial = True)
    if snack_object.is_valid():
        snack_object.save()
        return Response(snack_object.data , status=status.HTTP_201_CREATED)
    else:
        return Response(snack_object.errors , status=status.HTTP_400_BAD_REQUEST)

@api_view(["DELETE"])
def api_delete_snack(request , pk):
    try:
        snack = Snack.objects.get(id = pk)
        snack.delete()
        return Response({"message":"snack deleted"})
    except Exception as e:
        return Response({"error" : f"{e}"})