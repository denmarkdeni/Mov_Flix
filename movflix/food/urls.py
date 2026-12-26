from django.urls import path
from food import views

urlpatterns = [
    path("create/",views.add_snack , name="add_snack"),
    path("list/",views.snack_list , name="snack_list"),
]