from django.urls import path
from . import views

urlpatterns = [
    path('toggle/', views.toggle_like, name='toggle_like'),
    path('user-vote/', views.get_user_vote, name='user_vote'),
    path('stats/', views.get_likes, name='likes_stats'),
]