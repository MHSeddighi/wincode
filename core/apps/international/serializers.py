from rest_framework import serializers
from utils.serializers import JalaliDateField, JalaliDateTimeField

from .models import I18nPrefix


class ValueSerializer(serializers.Serializer):
    value = serializers.SerializerMethodField()

    def get_value(self, obj):
        return obj["field"]


class PrefixSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    zone = serializers.CharField()
    code = serializers.CharField(source="code2")
    region = serializers.CharField(source="region2")
    country = serializers.CharField()
    location = serializers.CharField()
    operator = serializers.CharField()
    type = serializers.CharField()
    sub_type = serializers.CharField()

    reference_number = serializers.CharField()
    document_number = serializers.CharField()

    range_min = serializers.IntegerField(source="range_min2")
    range_max = serializers.IntegerField(source="range_max2")

    description = serializers.CharField()
    updated_at = JalaliDateField()
    
    
class PrefixLevelSerializer(serializers.Serializer):
    region = serializers.CharField(source="region2")
    
    range_min = serializers.IntegerField(source="min_range")
    range_max = serializers.IntegerField(source="max_range")
