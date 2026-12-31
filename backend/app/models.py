from django.db import models

class Product(models.Model):
    title = models.CharField(max_length=50)
    desc = models.TextField(max_length=200)
    price = models.PositiveIntegerField()
    image = models.ImageField(upload_to='images/')

    def __str__(self):
        return self.title