from django.shortcuts import render


from rest_framework import generics, views, mixins, filters
from django_filters.rest_framework import DjangoFilterBackend
from django.http import JsonResponse
from django.db import models

from .models import *
from .serializers import *


class PrefixList(generics.ListAPIView):
    queryset = Prefix.objects.all()
    serializer_class = PrefixSerializer
    filter_backends = [filters.OrderingFilter, DjangoFilterBackend]
    ordering_fields = ['document__number', 'operator', 'region', 'code', 'state', 'city', 'scpc', 'center_type', 'center_name']
    ordering = ['-document__number', 'region', 'code']
    filterset_fields = {
        'document__number': ['exact', 'in'],
        'operator': ['exact', 'in'],
        'range_min': ['exact'],
        'range_max': ['exact'],
        'region': ['exact', 'in'],
        'code': ['exact', 'in'],
        'state': ['exact', 'in'],
        'city': ['exact', 'in'],
        'scpc': ['exact', 'in'],
        'center_name': ['exact', 'in'],
        'center_type': ['exact', 'in'],
    }
