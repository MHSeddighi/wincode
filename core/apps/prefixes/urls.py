from django.urls import path

from . import views

urlpatterns = [
    path("", views.PrefixList.as_view(), name="prefix-list"),
    path("/create", views.PrefixCreate.as_view(), name="prefix-create"),
    path("/<str:field>/values", views.ValueList.as_view(), name="values-list"),
    path("/export", views.ExportPrefixes.as_view(), name="prefix-export"),
    path("/<int:pk>", views.PrefixDetail.as_view(), name="prefix-detail"),
    path("/<int:pk>/delete", views.PrefixDelete.as_view(), name="prefix-delete"),
    path("/<int:pk>/update", views.PrefixUpdate.as_view(), name="prefix-update"),
]
