from django.urls import path
from .views import *


urlpatterns = [
    path('data/dump/', DumpDataView.as_view(), name='dump-data'),
]
