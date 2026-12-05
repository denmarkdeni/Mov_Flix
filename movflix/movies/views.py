from django.shortcuts import render, HttpResponse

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