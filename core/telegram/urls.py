from django.urls import path
from . import views

urlpatterns = [
    path('send/', views.send_to_telegram, name='send_telegram'),
]