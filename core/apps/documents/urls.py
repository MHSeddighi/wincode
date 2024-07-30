from django.urls import path

from . import views

urlpatterns = [
    path("/parse", views.ParseDocument.as_view(), name="document-parse"),
    path("/restore", views.ImportISMN.as_view(), name="document-ismn"),
    path("/last", views.LastDocument.as_view(), name="document-last"),
    path("/compare", views.ComparePrefixes.as_view(), name="document-compare"),
    path("", views.DocumentList.as_view(), name="document-list"),
    path("/init", views.CreateDocument.as_view(), name="document-init"),
    path("/<str:uuid>/update", views.UpdateDocument.as_view(), name="document-update"),
    path(
        "/<str:uuid>/export", views.DocumentFileView.as_view(), name="document-export"
    ),
    path(
        "/<str:uuid>/confirm",
        views.ConfirmDocumentView.as_view(),
        name="document-confirm",
    ),
    path(
        "/<str:uuid>/exec",
        views.ExecDocumentView.as_view(),
        name="exec-confirm",
    ),
    path(
        "/<str:uuid>/remove", views.DocumentRemoveDoc.as_view(), name="document-remove"
    ),
    path("/<str:uuid>/run", views.DocumentRunDoc.as_view(), name="document-run"),
    path("/<str:uuid>/delete", views.DeleteDocument.as_view(), name="document-delete"),
    path("/<int:number>", views.DocumentDetail.as_view(), name="document-detail"),
]
