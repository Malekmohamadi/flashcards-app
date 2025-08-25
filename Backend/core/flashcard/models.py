# core/flashcard/models.py
from django.db import models
from django.contrib.auth.models import User

class FlashCard(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    question = models.CharField(max_length=255)
    answer = models.TextField()

    def __str__(self):
        return self.question
