import django_filters
from django.db.models.functions import Concat

from .models import I18nPrefix


class PrefixFilter(django_filters.FilterSet):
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

