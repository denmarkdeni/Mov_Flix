from django.db import models

class Movie(models.Model):
    title = models.CharField(max_length=50, null=False , unique=True)
    ratings = models.IntegerField()
    price = models.DecimalField(max_digits=6,decimal_places=2)
    released_at = models.DateField()
    block_buster = models.BooleanField(default=False)
    image = models.ImageField(upload_to="movies/")