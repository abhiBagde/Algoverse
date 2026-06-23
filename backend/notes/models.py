from django.db import models
from django.contrib.auth.models import User


# Create your models here.
class notes(models.Model):
    title = models.CharField(max_length=100)
