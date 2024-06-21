from django.urls import path
from .views import *


urlpatterns = [
    path('', PrefixList.as_view(), name='prefix-list'),
    path('/<str:field>/values', ValueList.as_view(), name='values-list'),
    path('/export', ExportPrefixes.as_view(), name='prefix-export'),
    path('/<int:pk>', PrefixDetail.as_view(), name='prefix-detail'),
]
