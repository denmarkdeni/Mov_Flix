from django.urls import path
from food import views

urlpatterns = [
    path("create/",views.add_snack , name="add_snack"),
    path("list/",views.snack_list , name="snack_list"),
    path("update/<int:id>/",views.update_snack , name="update_snack"),
    path("delete/<int:id>/",views.delete_snack , name="delete_snack"),

    path('api/snacks/',views.api_snacks_list),
    path('api/snacks/<int:id>/',views.api_snack),
    path('api/add-snack/' , views.api_add_snack),
    path('api/update-snack/<int:pk>/' , views.api_update_snack),
    path('api/delete-snack/<int:pk>/' , views.api_delete_snack),
]

