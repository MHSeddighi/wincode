from rest_framework import serializers
from utils.serializers import JalaliDateTimeField


class PrefixRange(serializers.Serializer):
    min = serializers.IntegerField()
    max = serializers.IntegerField()


class PrefixParseResultSerializer(serializers.Serializer):
    number = serializers.CharField()
    stateNumber = serializers.CharField()
    state = serializers.CharField()
    city = serializers.CharField()
    scpc = serializers.CharField()
    center = serializers.CharField()
    operator = serializers.CharField()
    range = PrefixRange()
    

class UserSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    first_name = serializers.CharField()
    last_name = serializers.CharField()
    avatar = serializers.ImageField()
    phone = serializers.CharField()


class DocumentListSerializer(serializers.Serializer):
    number = serializers.IntegerField()
    uuid = serializers.UUIDField()
    signed_at = JalaliDateTimeField()
    created_at = JalaliDateTimeField()
    creator = UserSerializer()
    status = serializers.CharField()
    data_file = serializers.FileField()
    signed_file = serializers.FileField()


class LastDocumentSerializer(serializers.Serializer):
    number = serializers.IntegerField()
    created_at = JalaliDateTimeField()
    creator = UserSerializer()
    status = serializers.CharField()
    prefix_count = serializers.SerializerMethodField()
    
    def get_prefix_count(self, obj):
        return obj.prefixes.count()
