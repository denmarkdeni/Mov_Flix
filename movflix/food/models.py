from django.db import models

class Snack(models.Model):
    name = models.CharField(max_length=50)
    price = models.DecimalField(max_digits=8,decimal_places=2)
    available = models.BooleanField()
    kind = models.CharField(choices=[('veg' , 'Veg'),('non-veg' , 'Non-Veg')])
    image = models.ImageField(upload_to="snacks/")
    iso = models.FileField(upload_to="iso/")
    launched_at = models.DateField(auto_now=True)