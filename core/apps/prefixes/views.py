from django.shortcuts import render


from rest_framework import generics, views, mixins, filters
from django_filters.rest_framework import DjangoFilterBackend
from django.contrib.postgres.search import TrigramSimilarity
from django.http import JsonResponse, HttpResponse
from django.db import models

from openpyxl import load_workbook
from openpyxl.worksheet.worksheet import Worksheet
import pandas as pd

import io

from .models import *
from .serializers import *
from .filters import *


class PrefixList(generics.ListAPIView):
    queryset = Prefix.objects.all().select_related('document')
    serializer_class = PrefixSerializer
    filter_backends = [filters.OrderingFilter, DjangoFilterBackend]
    ordering_fields = ['document__number', 'operator', 'region', 'code', 'state', 'city', 'scpc', 'center_type', 'center_name']
    ordering = ['-document__number', 'region', 'code']
    filterset_class = PrefixFilter
    

class StateList(generics.ListAPIView):
    queryset = Prefix.objects.all().values_list('state').distinct()
    serializer_class = ValueSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = {
        'state': ['contains']
    }
    
    
class CityList(generics.ListAPIView):
    queryset = Prefix.objects.all().values_list('city').distinct()
    serializer_class = ValueSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = {
        'city': ['contains']
    }
    
    
class RegionList(generics.ListAPIView):
    queryset = Prefix.objects.all().values_list('region').distinct()
    serializer_class = ValueSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = {
        'region': ['contains']
    }
    
    
class CodeList(generics.ListAPIView):
    queryset = Prefix.objects.all().values_list('code').distinct()
    serializer_class = ValueSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = {
        'code': ['contains']
    }
    
    
class ValueList(generics.ListAPIView):
    serializer_class = ValueSerializer
    
    def get_queryset(self):
        query = self.request.query_params.get('q')
        field = self.kwargs['field']
        
        base = Prefix.objects.all()
        
        if query:
            base = base.annotate(
                sim=TrigramSimilarity(field, query)
            ).order_by('-sim')
            
        return base.values(field=models.F(field)).filter(**{
            f'{field}__isnull': False    
        }).distinct()

    
class ExportPrefixes(generics.GenericAPIView):
    queryset = Prefix.objects.all().select_related('document')
    serializer_class = ISMNSerializer
    filter_backends = [filters.OrderingFilter, DjangoFilterBackend]
    ordering_fields = ['document__number', 'operator', 'region', 'code', 'state', 'city', 'scpc', 'center_type', 'center_name']
    ordering = ['-document__number', 'region', 'code']
    filterset_fields = {
        'document__number': ['exact', 'in'],
        'document__status': ['exact', 'in'],
        'operator': ['exact', 'in'],
        'range_min': ['exact'],
        'range_max': ['exact'],
        'is_active': ['exact'],
        'region': ['exact', 'in'],
        'code': ['exact', 'in'],
        'state': ['exact', 'in'],
        'city': ['exact', 'in'],
        'scpc': ['exact', 'in'],
        'center_name': ['exact', 'in'],
        'center_type': ['exact', 'in'],
        'matched_status': ['in']
    }
    
    def list(self, request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset())
        serializer = self.get_serializer(queryset, many=True)
        return serializer.data
    
    def get(self, request, *args, **kwargs):
        data = self.list(request, *args, **kwargs)
        df = pd.DataFrame(data)
        custom_headers = {
            'region': 'كد',
            'code': 'پيش شماره',
            'range': 'تعدادارقام مشترك',
            'operator': 'نام مركز',
            'city': 'نام مركزمادر',
            'state_code': 'كدمركزمادر',
            'state': 'استان',
            'document_date': 'تاريخ سند',
            'document_number': 'شماره سند',
            'system_type': 'نوع سيستم',
            'center_type': 'نوع مركز',
            'national_code': 'كدجغرافيايي',
            'full_code': 'كد+پيش شماره',
        }
        df.rename(columns=custom_headers, inplace=True)
        
        output = io.BytesIO()
        df.to_excel(output, index=False, engine='openpyxl')
        output.seek(0)
        
        workbook = load_workbook(output)
        sheet = workbook.active
        sheet.sheet_view.rightToLeft = True

        # Save the modified workbook to a new BytesIO object
        response_output = io.BytesIO()
        workbook.save(response_output)
        response_output.seek(0)

        # Return the file as a response
        response = HttpResponse(response_output, content_type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
        response['Content-Disposition'] = 'attachment; filename="output.xlsx"'
        return response


class PrefixDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Prefix.objects.all().select_related('document')
    serializer_class = PrefixSerializer
