from django.contrib.auth.models import Permission
from rest_framework import serializers

from .models import User


class UserProfile(serializers.ModelSerializer):
    permissions = serializers.SerializerMethodField()

    def get_permissions(self, obj):
        query = None
        if not obj.is_active:
            query = Permission.objects.none()
        elif obj.is_superuser:
            query = Permission.objects.all()
        else:
            query = obj.user_permissions.all() | Permission.objects.filter(
                group__user=obj
            )
        return set(query.values_list("codename", flat=True))

    class Meta:
        model = User
        fields = (
            "id",
            "first_name",
            "last_name",
            "username",
            "phone",
            "avatar",
            "permissions",
        )
        read_only_fields = ("id", "username")
