from django.db import models

from django.contrib.auth.models import User
from django.db import models
from django.contrib.auth import get_user_model

class Player(models.Model):
    user = models.ForeignKey(
        get_user_model(), 
        on_delete=models.CASCADE
    )
    player_name = models.CharField(max_length=100)
    opponent_team = models.CharField(max_length=100)
    
    points = models.IntegerField(null=True)
    time = models.CharField(max_length=10, null=True)

    ft_made = models.IntegerField(null=True)
    ft_attempted = models.IntegerField(null=True)

    two_pointers_made = models.IntegerField(null=True)
    two_pointers_attempted = models.IntegerField(null=True)

    three_pointers_made = models.IntegerField(null=True)
    three_pointers_attempted = models.IntegerField(null=True)

    defensive_rebounds = models.IntegerField(null=True)
    offensive_rebounds = models.IntegerField(null=True)
    assists = models.IntegerField(null=True)
    steals = models.IntegerField(null=True)
    blocks = models.IntegerField(null=True)
    turnovers = models.IntegerField(null=True)

    fouls_committed = models.IntegerField(null=True)
    fouls_against = models.IntegerField(null=True)

    pir = models.IntegerField(null=True)
    location = models.CharField(max_length=10, null=True, blank=True)


    def __str__(self):
        return f"{self.player_name} ({self.opponent_team})"



class UploadedFile(models.Model):
    file = models.FileField(upload_to="uploads/")
    uploaded_at = models.DateTimeField(auto_now_add=True)



