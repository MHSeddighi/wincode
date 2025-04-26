from rest_framework import serializers
from utils.serializers import JalaliDateField, JalaliDateTimeField

from apps.prefixes.models import Prefix


class UserSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    first_name = serializers.CharField()
    last_name = serializers.CharField()
    avatar = serializers.ImageField()
    phone = serializers.CharField()

    class Meta:
        ref_name = "PrefixUserSerializer"


class DocumentSerializer(serializers.Serializer):
    number = serializers.IntegerField()
    uuid = serializers.UUIDField()
    signed_at = JalaliDateTimeField()
    created_at = JalaliDateTimeField()
    creator = UserSerializer()

    class Meta:
        ref_name = "DocumentPrefixSerializer"


class PrefixSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    document = DocumentSerializer()
    code = serializers.SerializerMethodField()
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

    matched_status = serializers.CharField()

    description = serializers.CharField()
    created_at = JalaliDateTimeField()
    
    is_active = serializers.BooleanField()

    def get_code(self, obj):
        return obj.code[0:4] if obj.region else obj.code


class PrefixCreateSerializer(serializers.ModelSerializer):
    code = serializers.CharField()
    region = serializers.CharField(required=False, allow_null=True, allow_blank=True)
    state = serializers.CharField(required=False, allow_null=True, allow_blank=True)
    city = serializers.CharField(required=False, allow_null=True, allow_blank=True)
    operator = serializers.CharField()
    center_type = serializers.CharField(
        required=False, allow_null=True, allow_blank=True
    )
    center_name = serializers.CharField(
        required=False, allow_null=True, allow_blank=True
    )
    scpc = serializers.CharField(required=False, allow_null=True, allow_blank=True)

    range_min = serializers.IntegerField()
    range_max = serializers.IntegerField()

    description = serializers.CharField(
        required=False, allow_null=True, allow_blank=True
    )

    def create(self, validated_data):
        instance = super().create(validated_data)
        instance.is_active = True
        instance.save()
        return instance

    class Meta:
        model = Prefix
        fields = (
            "code",
            "region",
            "state",
            "city",
            "operator",
            "center_type",
            "center_name",
            "scpc",
            "range_min",
            "range_max",
            "description",
        )


class ISMNSerializer(serializers.Serializer):
    region = serializers.CharField()
    code = serializers.CharField()
    range = serializers.SerializerMethodField()
    operator = serializers.CharField()
    city = serializers.CharField()
    state_code = serializers.SerializerMethodField()
    state = serializers.CharField()
    document_date = serializers.SerializerMethodField()
    document_number = serializers.SerializerMethodField()
    system_type = serializers.CharField()
    center_type = serializers.CharField()
    national_code = serializers.SerializerMethodField()
    full_code = serializers.SerializerMethodField()

    def get_range(self, obj):
        return f"{obj.range_min}-{obj.range_max}"

    def get_document_date(self, obj):
        return (
            JalaliDateField().to_representation(obj.document.signed_at)
            if obj.document
            else "-"
        )

    def get_document_number(self, obj):
        return obj.document.number if obj.document else "-"

    def get_national_code(self, obj):
        return "-"

    def get_full_code(self, obj):
        return (obj.region or "") + (obj.code or "")

    def get_state_code(self, obj):
        return obj.region


class ValueSerializer(serializers.Serializer):
    value = serializers.SerializerMethodField()

    def get_value(self, obj):
        return obj["field"]
