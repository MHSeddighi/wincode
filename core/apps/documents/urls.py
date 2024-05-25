from django.urls import path
from .views import *


urlpatterns = [
    path('/parse', ParseDocument.as_view(), name='document-parse'),
    path('/restore', ImportISMN.as_view(), name='document-ismn'),
    path('/last', LastDocument.as_view(), name='document-last'),
    path('', DocumentList.as_view(), name='document-list'),
]
