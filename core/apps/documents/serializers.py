from django.utils import timezone
from rest_framework import serializers
from utils.helpdest import get_dest
from utils.serializers import (
    JalaliDateField,
    JalaliDateTimeField,
    NormalizedCharField,
)

from ..prefixes.models import MatchStatus, Prefix
from .models import Document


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


class PrefixComparableFields:
    def __init__(self, range_min, range_max, operator):
        self.range_min = range_min
        self.range_max = range_max
        self.operator = operator


class UserSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    first_name = serializers.CharField()
    last_name = serializers.CharField()
    avatar = serializers.ImageField()
    phone = serializers.CharField()

    class Meta:
        ref_name = "DocumentUserSerializer"


class DocumentListSerializer(serializers.Serializer):
    number = serializers.IntegerField()
    uuid = serializers.UUIDField()
    signed_at = JalaliDateTimeField()
    exec_at = JalaliDateTimeField()
    created_at = JalaliDateTimeField()
    creator = UserSerializer()
    status = serializers.CharField()
    state = serializers.CharField()
    execution = serializers.CharField()
    data_file = serializers.FileField()
    signed_file = serializers.FileField()


class DocumentDetailSerializer(serializers.Serializer):
    number = serializers.IntegerField()
    uuid = serializers.UUIDField()
    signed_at = JalaliDateTimeField()
    exec_at = JalaliDateTimeField()
    created_at = JalaliDateTimeField()
    creator = UserSerializer()
    status = serializers.CharField()
    execution = serializers.CharField()
    data_file = serializers.FileField()
    signed_file = serializers.FileField()
    can_delete = serializers.SerializerMethodField()
    source = serializers.CharField()

    def get_can_delete(self, obj):
        return Document.objects.max_number() == obj.number


class LastDocumentSerializer(serializers.Serializer):
    number = serializers.IntegerField()
    created_at = JalaliDateTimeField()
    exec_at = JalaliDateTimeField()
    creator = UserSerializer()
    status = serializers.CharField()
    execution = serializers.CharField()
    prefix_count = serializers.SerializerMethodField()

    def get_prefix_count(self, obj):
        return Prefix.objects.filter(is_active=True).count()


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


class PrefixIdentifierSerializer(serializers.Serializer):
    id = serializers.IntegerField()


class PrefixSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    code = serializers.SerializerMethodField()
    region = serializers.CharField(allow_blank=True, allow_null=True, required=False)
    state = NormalizedCharField(allow_blank=True, allow_null=True, required=False)
    city = NormalizedCharField(required=False, allow_null=True, allow_blank=True)
    operator = NormalizedCharField()
    system_type = serializers.CharField(
        required=False, allow_null=True, allow_blank=True
    )
    center_name = serializers.CharField(
        required=False, allow_blank=True, allow_null=True
    )
    center_type = serializers.CharField()
    scpc = serializers.CharField(required=False, allow_blank=True, allow_null=True)

    range_min = serializers.IntegerField()
    range_max = serializers.IntegerField()

    matched_status = serializers.CharField(required=False, allow_null=True)
    matched_parent = PrefixParentSerializer(required=False, allow_null=True)

    description = serializers.CharField(required=False, allow_blank=True)

    def get_code(self, obj):
        return obj.code[0:4] if obj.region else obj.code


class PrefixUpdateSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    code = serializers.CharField()
    region = serializers.CharField(allow_blank=True, allow_null=True, required=False)
    state = NormalizedCharField(allow_blank=True, allow_null=True, required=False)
    city = NormalizedCharField(required=False, allow_null=True, allow_blank=True)
    operator = NormalizedCharField()
    system_type = serializers.CharField(
        required=False, allow_null=True, allow_blank=True
    )
    center_name = serializers.CharField(
        required=False, allow_blank=True, allow_null=True
    )
    center_type = serializers.CharField()
    scpc = serializers.CharField(required=False, allow_blank=True, allow_null=True)

    range_min = serializers.IntegerField()
    range_max = serializers.IntegerField()

    matched_status = serializers.CharField(required=False, allow_null=True)
    matched_parent = PrefixParentSerializer(required=False, allow_null=True)

    description = serializers.CharField(required=False, allow_blank=True)


class PrefixDocParentSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    operator = serializers.CharField()
    range_min = serializers.IntegerField()
    range_max = serializers.IntegerField()
    description = serializers.CharField(required=False, allow_blank=True)
    range = serializers.SerializerMethodField()

    def get_range(self, obj):
        return f"{obj.range_min}-{obj.range_max}"


class PrefixDocSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    code = serializers.SerializerMethodField()
    region = serializers.CharField()
    state = serializers.CharField()
    city = serializers.CharField()
    operator = serializers.CharField()
    system_type = serializers.CharField(
        required=False, allow_null=True, allow_blank=True
    )
    center_name = serializers.CharField(
        required=False, allow_blank=True, allow_null=True
    )
    center_type = serializers.CharField()
    scpc = serializers.CharField(required=False, allow_blank=True, allow_null=True)

    range = serializers.SerializerMethodField()

    matched_status = serializers.CharField()
    matched_parent = PrefixDocParentSerializer(required=False, allow_null=True)

    def get_code(self, obj):
        return obj.code[0:4] if obj.region else obj.code

    def get_range(self, obj):
        return f"{obj.range_min}-{obj.range_max}"


class DocumentSerializer(serializers.Serializer):
    number = serializers.IntegerField()
    uuid = serializers.UUIDField()
    signed_at = JalaliDateField()
    created_at = JalaliDateTimeField()
    status = serializers.CharField()
    data_file = serializers.FileField()
    signed_file = serializers.FileField()
    prefixes = PrefixDocSerializer(many=True)
    deleted_prefixes = PrefixDocSerializer(many=True)

    class Meta:
        ref_name = "DocumentDocumentSerializer"


class PrefixRemoveDocSerializer(serializers.Serializer):
    action = serializers.SerializerMethodField()
    code = serializers.SerializerMethodField()
    prefix = serializers.SerializerMethodField()
    range = serializers.SerializerMethodField()
    dest = serializers.SerializerMethodField()

    def get_action(self, obj):
        return "RMV"

    def get_code(self, obj):
        return obj.region if obj.region else obj.code

    def get_prefix(self, obj):
        return obj.code if obj.region else ""

    def get_range(self, obj):
        return f"{obj.range_min}-{obj.range_max}"

    def get_dest(self, obj):
        return get_dest(obj.region, obj.city)


class PrefixRunDocSerializer(serializers.Serializer):
    locality = serializers.SerializerMethodField()
    action = serializers.SerializerMethodField()
    code = serializers.SerializerMethodField()
    prefix = serializers.SerializerMethodField()
    range = serializers.SerializerMethodField()
    dest = serializers.SerializerMethodField()

    def get_locality(self, obj):
        return "LOC" if not obj.region else "NAT"

    def get_action(self, obj):
        return "ADD"

    def get_code(self, obj):
        return obj.region if obj.region else obj.code

    def get_prefix(self, obj):
        return obj.code if obj.region else ""

    def get_range(self, obj):
        return f"{obj.range_min}-{obj.range_max}"

    def get_dest(self, obj):
        return get_dest(obj.region, obj.city)


class DocumentRemoveDocSerializer(serializers.Serializer):
    prefixes = PrefixRemoveDocSerializer(many=True)


class DocumentUpdateSerializer(serializers.Serializer):
    status = serializers.CharField()
    prefixes = PrefixUpdateSerializer(many=True)
    deleted_prefixes = PrefixIdentifierSerializer(many=True)
    number = serializers.HiddenField(default=Document.objects.next_number)

    def update(self, instance, validated_data):
        instance.status = validated_data.get("status", instance.status)
        instance.number = validated_data.get("number", instance.number)
        instance.save()

        for prefix_data in validated_data.get("prefixes", []):
            parent_id = (prefix_data.get("matched_parent", None) or {"id": None}).get(
                "id"
            )
            parent = None
            status = prefix_data.get("matched_status", None)
            if parent_id:
                parent = Prefix.objects.get(id=parent_id)
                if not status:
                    oc = parent.operator != prefix_data.get("operator")
                    rc = parent.range_min != prefix_data.get(
                        "range_min"
                    ) or parent.range_max != prefix_data.get("range_max")

                    if oc and rc:
                        status = MatchStatus.NEW_PREFIX
                    elif oc:
                        status = MatchStatus.OPERATOR_CHANGE
                    elif rc:
                        status = MatchStatus.LENGTH_FIX
                    else:
                        status = MatchStatus.NO_ACTION
            elif not status:
                status = MatchStatus.NEW_PREFIX
            Prefix.objects.create(
                document=instance,
                **{**prefix_data, "matched_parent": parent, "matched_status": status},
            )

        for prefix_data in validated_data.get("deleted_prefixes", []):
            prefix = Prefix.objects.get(id=prefix_data.get("id"))
            prefix.document_delete = instance
            prefix.save()

        return instance


class DocumentConfirmSerializer(serializers.Serializer):
    status = serializers.CharField()
    signed_file = serializers.FileField(required=False, allow_null=True)

    def update(self, instance, validated_data):
        instance.status = validated_data.get("status", instance.status)
        instance.signed_file = validated_data.get("signed_file", instance.signed_file)
        instance.signed_at = timezone.now()
        instance.save()

        for prefix in instance.prefixes.all():
            prefix.is_active = True
            if prefix.matched_parent:
                prefix.matched_parent.is_active = False
                prefix.matched_parent.save()
            prefix.save()

        for prefix in instance.deleted_prefixes.all():
            prefix.is_active = False
            prefix.save()

        return instance


class DocumentExecSerializer(serializers.Serializer):
    execution = serializers.CharField()

    def update(self, instance, validated_data):
        instance.execution = validated_data.get("execution", instance.execution)
        instance.exec_at = timezone.now()
        instance.save()
        return instance
