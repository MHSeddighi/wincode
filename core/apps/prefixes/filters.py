import django_filters

from .models import *


class PrefixFilter(django_filters.FilterSet):
    
    
    class Meta:
        model = Prefix
        fields = {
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
            'matched_status': ['exact', 'in'],
        }
