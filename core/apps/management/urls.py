from django.urls import path

from . import views

urlpatterns = [
    path("data/dump/", views.DumpDataView.as_view(), name="dump-data"),
]
