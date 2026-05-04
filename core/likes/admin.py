# core/likes/admin.py
from django.contrib import admin
from .models import Like


@admin.register(Like)
class LikeAdmin(admin.ModelAdmin):
    list_display = ("user", "page", "is_like")
    list_filter = ("is_like", "page")
    search_fields = ("user__username", "page")
