# core/likes/models.py
from django.db import models
from django.conf import settings


class Like(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    page = models.CharField(max_length=100)
    is_like = models.BooleanField()  # True = like, False = dislike

    class Meta:
        unique_together = ("user", "page")
