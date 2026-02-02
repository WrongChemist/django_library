from django.db import models

# Create your models here.
from django.db import models
from django.contrib.auth.models import User

class Book(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='books'
    )
    name = models.CharField(max_length=255)
    author = models.CharField(max_length=255)
    image = models.ImageField(
        upload_to='book_images/',
        null=True,
        blank=True,
        default='/placeholder.png',
    )

    def __str__(self):
        return f"{self.name} by {self.author}"
