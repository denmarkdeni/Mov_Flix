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

def calculate(request):
    print(request)
    # number1 = request.GET.get("num1") or 0
    # number2 = request.GET.get("num2") or 0
    number1 = request.POST.get("num1") or 0
    number2 = request.POST.get("num2") or 0
    ans = int(number1) + int(number2)
    return render(request , "calculate.html" , {"answer":ans})