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
    code = serializers.CharField()
    region = serializers.CharField()
    country = serializers.CharField()
    location = serializers.CharField()
    operator = serializers.CharField()
    type = serializers.CharField()
    sub_type = serializers.CharField()

    reference_number = serializers.CharField()
    document_number = serializers.CharField()

    range_min = serializers.IntegerField()
    range_max = serializers.IntegerField()

    description = serializers.CharField()
    updated_at = JalaliDateTimeField()
