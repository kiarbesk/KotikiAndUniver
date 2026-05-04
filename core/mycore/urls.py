# core/mycore/urls.py
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import TemplateView
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
PROJECT_ROOT = BASE_DIR.parent

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/auth/", include("users.urls")),
    path("api/likes/", include("likes.urls")),
    path("api/telegram/", include("telegram.urls")),
]

if settings.DEBUG:
    urlpatterns += static("/css/", document_root=PROJECT_ROOT / "web" / "css")
    urlpatterns += static("/js/", document_root=PROJECT_ROOT / "web" / "js")
    urlpatterns += static("/images/", document_root=PROJECT_ROOT / "web" / "images")
    urlpatterns += static("/media/", document_root=PROJECT_ROOT / "web" / "media")

    # HTML-страницы
    urlpatterns += [
        path("", TemplateView.as_view(template_name="index.html"), name="index"),
        path("kotiki/", TemplateView.as_view(template_name="kotiki.html")),
        path("prichini/", TemplateView.as_view(template_name="prichini.html")),
        path("sledstviya/", TemplateView.as_view(template_name="sledstviya.html")),
        path("Login/", TemplateView.as_view(template_name="Login.html")),
        path("Registration/", TemplateView.as_view(template_name="Registration.html")),
    ]
