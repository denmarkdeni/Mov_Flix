from django.shortcuts import render, HttpResponse, redirect
from movies.models import Movie
from django.contrib.auth.models import User
from django.contrib.auth import authenticate , login, logout

def home_page(request):
    # return HttpResponse("home page ....!")
    return render(request, "home.html")

def about_page(request):
    return HttpResponse("about page ...!")

def contact_page(request):
    return render(request , "contact.html")

def movies(request):
    context = {
        "theater":"PVR cinemas",
        "seat":22,
        "movies" : ["jailer","dc","doomsday"],
        "tickets" : "no"
    }
    return render(request , "movies.html", context )

def calculate(request):
    print(request)
    # number1 = request.GET.get("num1") or 0
    # number2 = request.GET.get("num2") or 0
    number1 = request.POST.get("num1") or 0
    number2 = request.POST.get("num2") or 0
    ans = int(number1) + int(number2)
    return render(request , "calculate.html" , {"answer":ans})

def movie_create_form(request):
    if request.method == "POST":
        title = request.POST.get("ttl")
        rate = request.POST.get("rate")
        price = request.POST.get("price")
        release = request.POST.get("release")
        bb = request.POST.get("bb") == "on"
        img = request.FILES.get("img")
        # print(title, rate , price , release , bb)
        Movie.objects.create(
            title=title,
            ratings=rate,
            price=price,
            released_at=release,
            block_buster = bb,
            image=img
        )   
        print("movie created")
    return render(request,"movie/create.html")

def movies_list(request):
    movies = Movie.objects.all()
    return render(request , "movie/list.html" , {"movies":movies})

def movie_update_form(request, id):
    movie = Movie.objects.get(pk=id)
    if request.method == "POST":
        movie.title = request.POST.get("ttl")
        movie.ratings = request.POST.get("rate")
        movie.price = request.POST.get("price")
        movie.released_at = request.POST.get("release")
        movie.block_buster = request.POST.get("bb") == "on"
        img = request.FILES.get("img")
        if img:
            movie.image = img
        movie.save()
        print("movie updated")
        return redirect("movies_list")
    return render(request,"movie/update.html",{"movie":movie})

def movie_delete(request , id):
    movie = Movie.objects.get(pk=id)
    if request.method == "POST":
        movie.delete()
        return redirect("movies_list")
    return render(request , "movie/delete.html" , {"movie":movie})

import json

def sign_up(request):
    if request.method == "POST":
        data = json.loads(request.body)
        fullname = data.get('fullname')
        email = data.get('email')
        username = data.get('username')
        password = data.get('password')

        if User.objects.filter(username=username).exists():
            print("username already exist")

        User.objects.create_user(
            last_name=fullname,
            email=email,
            username=username,
            password=password
        )
        print("registered successfully")
        return redirect("sign_in")
    return render(request , "auth/reg.html")

def sign_in(request):
    if request.method == "POST":
        usr = request.POST.get("username")
        pwd = request.POST.get("password")
        user = authenticate(username=usr,password=pwd)
        if user:
            print("login success")
        else:
            print("invalid credentials")
    return render(request , "auth/login.html")

