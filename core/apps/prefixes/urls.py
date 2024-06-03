from django.urls import path
from .views import *


urlpatterns = [
    path('', PrefixList.as_view(), name='prefix-list'),
]
