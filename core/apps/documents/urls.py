from django.urls import path
from .views import *


urlpatterns = [
    path('/parse', ParseDocument.as_view(), name='document-parse'),
    path('/restore', ImportISMN.as_view(), name='document-ismn'),
    path('/last', LastDocument.as_view(), name='document-last'),
    path('/compare', ComparePrefixes.as_view(), name='document-compare'),
    path('', DocumentList.as_view(), name='document-list'),
    path('/init', CreateDocument.as_view(), name='document-init'),
    path('/<str:uuid>/update', UpdateDocument.as_view(), name='document-update'),
    path('/<str:uuid>/export', DocumentFileView.as_view(), name='document-export'),
    path('/<str:uuid>/confirm', ConfirmDocumentView.as_view(), name='document-confirm'),
    path('/<str:uuid>/remove', DocumentRemoveDoc.as_view(), name='document-remove'),
    path('/<str:uuid>/run', DocumentRunDoc.as_view(), name='document-run'),
    path('/<str:uuid>/delete', DeleteDocument.as_view(), name='document-delete'),
    path('/<int:number>', DocumentDetail.as_view(), name='document-detail'),
]
