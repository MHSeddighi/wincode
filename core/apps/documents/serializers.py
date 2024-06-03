from rest_framework import serializers
from utils.serializers import JalaliDateTimeField, LimitedLengthCharField
from .models import *
from ..prefixes.models import Prefix
from django.db import models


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
    
    
class DocumentDetailSerializer(serializers.Serializer):
    number = serializers.IntegerField()
    uuid = serializers.UUIDField()
    signed_at = JalaliDateTimeField()
    created_at = JalaliDateTimeField()
    creator = UserSerializer()
    status = serializers.CharField()
    data_file = serializers.FileField()
    signed_file = serializers.FileField()
    can_delete = serializers.SerializerMethodField()
    
    def get_can_delete(self, obj):
        return Document.objects.max_number() == obj.number


class LastDocumentSerializer(serializers.Serializer):
    number = serializers.IntegerField()
    created_at = JalaliDateTimeField()
    creator = UserSerializer()
    status = serializers.CharField()
    prefix_count = serializers.SerializerMethodField()
    
    def get_prefix_count(self, obj):
        return obj.prefixes.count()


class DocumentCreateSerializer(serializers.Serializer):
    uuid = serializers.UUIDField(read_only=True)
    data_file = serializers.FileField(required=False)
    creator = serializers.CurrentUserDefault()

    def create(self, validated_data):
        return Document.objects.create(**validated_data)
    
    
class PrefixParentSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    operator = serializers.CharField()
    range_min = serializers.IntegerField()
    range_max = serializers.IntegerField()
    description = serializers.CharField(required=False, allow_blank=True)


class PrefixSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    code = LimitedLengthCharField(max_output_length=4)
    region = serializers.CharField()
    state = serializers.CharField()
    city = serializers.CharField()
    operator = serializers.CharField()
    system_type = serializers.CharField(required=False, allow_null=True, allow_blank=True)
    center_name = serializers.CharField(required=False, allow_blank=True, allow_null=True)
    center_type = serializers.CharField()
    scpc = serializers.CharField(required=False, allow_blank=True, allow_null=True)
    
    range_min = serializers.IntegerField()
    range_max = serializers.IntegerField()
    
    matched_status = serializers.CharField()
    matched_parent = PrefixParentSerializer(required=False, allow_null=True)
    
    description = serializers.CharField(required=False, allow_blank=True)


class DocumentUpdateSerializer(serializers.Serializer):
    status = serializers.CharField()
    prefixes = PrefixSerializer(many=True)
    number = serializers.HiddenField(default=Document.objects.next_number)
    
    def update(self, instance, validated_data):
        instance.status = validated_data.get('status', instance.status)
        instance.number = validated_data.get('number', instance.number)
        instance.save()
        
        for prefix_data in validated_data.get('prefixes', []):
            print(prefix_data)
            parent_id = (prefix_data.get('matched_parent', None) or {"id": None}).get("id")
            parent = None
            if parent_id:
                parent = Prefix.objects.get(id=parent_id)
            Prefix.objects.create(document=instance, **{**prefix_data, "matched_parent": parent} )
        
        return instance
