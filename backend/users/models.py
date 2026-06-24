from django.db import models
from django.contrib.auth.models import AbstractUser

# Making model [table] for the user that would be athenticated
class User(AbstractUser):
    AVATAR_CHOICES=[
        ("avatar1.webp", "A1"),
        ("avatar2.webp", "A2"),
        ("avatar3.webp", "A3"),
        ("avatar4.webp", "A4"),
        ("avatar5.webp", "A5"),
        ("avatar6.webp", "A6"),
        ("avatar7.webp", "A7"),
        ("avatar8.webp", "A8"),
    ]
    google_id = models.CharField(max_length=255, blank=True, null=True,unique=True)
    profileAvatar = models.CharField(choices=AVATAR_CHOICES,default="avatar1.webp", blank=True, max_length=100)
    