import django_filters
from django.db.models.functions import Concat

from .models import I18nPrefix


class PrefixFilter(django_filters.FilterSet):
    full_code__contains = django_filters.CharFilter(method="filter_full_code_contains")
    full_code__startswith = django_filters.CharFilter(
        method="filter_full_code_startswith"
    )
    full_code__in = django_filters.CharFilter(method="filter_full_code_in")
    full_code = django_filters.CharFilter(method="filter_full_code")
    
    def filter_full_code_contains(self, queryset, name, value):
        return queryset.annotate(full_code=Concat("region", "code")).filter(
            full_code__icontains=value
        )

    def filter_full_code_in(self, queryset, name, value):
        return queryset.annotate(full_code=Concat("region", "code")).filter(
            full_code__in=value.split(",")
        )

    def filter_full_code(self, queryset, name, value):
        return queryset.annotate(full_code=Concat("region", "code")).filter(
            full_code=value
        )

    def filter_full_code_startswith(self, queryset, name, value):
        return queryset.annotate(full_code=Concat("region", "code")).filter(
            full_code__startswith=value
        )
    
    class Meta:
        model = I18nPrefix
        fields = {
            "reference_number": ["exact", "in", "contains", "isnull"],
            "document_number": ["exact", "in", "contains", "isnull"],
            "zone": ["exact", "in", "contains", "isnull"],
            "operator": ["exact", "in", "contains", "isnull"],
            "range_min": ["exact"],
            "range_max": ["exact"],
            "is_active": ["exact"],
            "region": ["exact", "in", "contains", "startswith", "isnull"],
            "code": ["exact", "in", "contains", "startswith", "isnull"],
            "country": ["exact", "in", "contains", "isnull"],
            "location": ["exact", "in", "contains", "isnull"],
            "sub_type": ["exact", "in", "contains", "isnull"],
            "type": ["exact", "in", "contains", "isnull"],
        }
