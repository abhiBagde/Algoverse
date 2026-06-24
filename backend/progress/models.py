from django.db import models
from django.conf import settings
from topics.models import TopicsList
# Create your models here.
class Progress(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    topic = models.ForeignKey(TopicsList, on_delete=models.CASCADE)
    isCompleted = models.BooleanField(default=False)

class Meta:
    unique_together = ("user","topic")