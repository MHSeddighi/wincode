from rest_framework import serializers
from utils.serializers import JalaliDateTimeField, LimitedLengthCharField


class UserSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    first_name = serializers.CharField()
    last_name = serializers.CharField()
    avatar = serializers.ImageField()
    phone = serializers.CharField()


class DocumentSerializer(serializers.Serializer):
    number = serializers.IntegerField()
    uuid = serializers.UUIDField()
    signed_at = JalaliDateTimeField()
    created_at = JalaliDateTimeField()
    creator = UserSerializer()


class PrefixSerializer(serializers.Serializer):
    document = DocumentSerializer()
    code = serializers.CharField()
    region = serializers.CharField()
    state = serializers.CharField()
    city = serializers.CharField()
    operator = serializers.CharField()
    system_type = serializers.CharField()
    center_type = serializers.CharField()
    center_name = serializers.CharField()
    scpc = serializers.CharField()
    
    range_min = serializers.IntegerField()
    range_max = serializers.IntegerField()
    
    description = serializers.CharField()
    created_at = JalaliDateTimeField()
