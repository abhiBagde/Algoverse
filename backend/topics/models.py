from django.db import models

# Create your models here.
class TopicsList(models.Model):
    category = models.CharField(
        choices=[
            ("algorithm", "Algorithm"),
            ("datastructure", "Data Structure")
        ]
    )
    difficulty = models.CharField(
        choices=[
            ("easy", "Easy"),
            ("medium", "Medium"),
            ("hard", "Hard")
        ]
    )
    sub_category = models.CharField(max_length=100)
    title = models.CharField(max_length=150)