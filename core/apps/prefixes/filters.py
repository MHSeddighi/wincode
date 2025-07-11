import django_filters
from django.db.models.functions import Concat
from django.db.models import Exists, OuterRef

from .models import Prefix


class PrefixFilter(django_filters.FilterSet):
    full_code__contains = django_filters.CharFilter(method="filter_full_code_contains")
    full_code__startswith = django_filters.CharFilter(
        method="filter_full_code_startswith"
    )
    full_code__in = django_filters.CharFilter(method="filter_full_code_in")
    full_code = django_filters.CharFilter(method="filter_full_code")
    history = django_filters.BooleanFilter(method="filter_hist")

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
        
    def filter_hist(self, queryset, name, value):
        if value == False:
            return queryset.filter(~Exists(Prefix.objects.filter(
                region = OuterRef("region"),
                code = OuterRef("code"),
                created_at__gt = OuterRef("created_at"),
            )))
        return queryset

    class Meta:
        model = Prefix
        fields = {
            "id": ["exact", "in"],
            "document__number": ["exact", "in", "contains", "isnull", "gte", "lte"],
            "document__created_at": ["gte", "lte"],
            "document__status": ["exact", "in", "contains"],
            "operator": ["exact", "in", "contains", "isnull"],
            "range_min": ["exact"],
            "range_max": ["exact"],
            "is_active": ["exact"],
            "region": ["exact", "in", "contains", "startswith", "isnull"],
            "code": ["exact", "in", "contains", "startswith", "isnull"],
            "state": ["exact", "in", "contains", "isnull"],
            "city": ["exact", "in", "contains", "isnull"],
            "scpc": ["exact", "in", "contains", "isnull"],
            "center_name": ["exact", "in", "contains", "isnull"],
            "center_type": ["exact", "in", "contains", "isnull"],
            "matched_status": ["exact", "in", "contains"],
            "created_at": ["gte", "lte"],
        }
