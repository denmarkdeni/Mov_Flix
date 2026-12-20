from django.urls import path
from movies import views

urlpatterns = [
    path('', views.home_page,name="home"),
    path('about/', views.about_page,name="about"),
    path('contact/',views.contact_page,name="contact"),
    path('movies/',views.movies,name="movies"),
    path('calc/',views.calculate,name="calculator"),
    path('movie/create/form/', views.movie_create_form , name="movie_create"),
    path('movies/list/', views.movies_list , name="movies_list"),
    path('movie/<int:id>/', views.movie_update_form , name="movie_update"),
    path('movie/delete/<int:id>/',views.movie_delete , name="movie_delete"),

    # auth
    path('sign/up/',views.sign_up , name="sign_up"),
    path('sign/in/',views.sign_in , name="sign_in"),
]