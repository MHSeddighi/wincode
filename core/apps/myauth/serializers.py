from rest_framework import serializers

from .models import *


class UserProfile(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'first_name', 'last_name', 'username', 'phone', 'avatar')
        read_only_fields = ('id', 'username')
