from django.urls import path

from . import views

urlpatterns = [
    path("/restore", views.Import.as_view(), name="international-restore"),
    path("/prefixes", views.PrefixList.as_view(), name="international-restore"),
    path(
        "/prefixes/export", views.ExportPrefixes.as_view(), name="international-restore"
    ),
    path(
        "/<str:field>/values",
        views.ValueList.as_view(),
        name="international-values-list",
    ),
    path("/info", views.Info.as_view(), name="international-info"),
]
