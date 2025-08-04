# players/urls.py
from django.urls import path
from .views import register, login, get_players
from .views import FileUploadView
from .views import Player
from .views import get_my_stats
from .views import delete_player,update_player


urlpatterns = [
    path('register/',register,),
    path('login/', login),
    path('players/', get_players), 
    path('upload/', FileUploadView.as_view(), name='upload_excel'),
    path('mystats/', get_my_stats, name="get_my_stats"),
    path('player/delete/<int:pk>/', delete_player),
    path('player/update/<int:pk>/', update_player),
]
