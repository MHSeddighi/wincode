from django.urls import path

from . import views

urlpatterns = [
    path("/restore", views.Import.as_view(), name="international-restore"),
]
