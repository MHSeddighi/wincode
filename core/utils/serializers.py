import datetime

import jdatetime
from django.utils import timezone
from django.utils.functional import cached_property
from django.utils.module_loading import import_string
from rest_framework import serializers
from rest_framework.serializers import RelatedField

from .normalizers import persian_normalize


class JalaliDateTimeField(serializers.DateTimeField):
    def to_representation(self, value):
        """
        Convert a datetime.datetime object to a Jalali datetime string.
        """
        if not isinstance(value, datetime.datetime):
            raise ValueError("Expected a datetime.datetime object")

        local_time = timezone.make_naive(value)

        jalali_date_time = jdatetime.datetime.fromgregorian(datetime=local_time)
        return jalali_date_time.strftime("%Y/%m/%d %H:%M")

    def to_internal_value(self, data):
        """
        Parse a Jalali datetime string and convert it to a datetime.datetime object.
        """
        try:
            date_part, time_part = data.split(" ")
            j_year, j_month, j_day = map(int, date_part.split("/"))
            hour, minute, second = map(int, time_part.split(":"))
            jalali_date_time = jdatetime.datetime(
                j_year, j_month, j_day, hour, minute, second
            )
            gregorian_date_time = jalali_date_time.togregorian()
            return gregorian_date_time
        except (ValueError, TypeError):
            raise serializers.ValidationError(
                "Invalid Jalali datetime format. Use YYYY-MM-DD HH:MM:SS."
            )


class JalaliDateField(serializers.DateTimeField):
    def to_representation(self, value):
        """
        Convert a datetime.datetime object to a Jalali datetime string.
        """
        if not isinstance(value, datetime.datetime):
            raise ValueError("Expected a datetime.datetime object")

        local_date = timezone.make_naive(value)

        jalali_date = jdatetime.date.fromgregorian(date=local_date)
        return jalali_date.strftime("%Y/%m/%d")

    def to_internal_value(self, data):
        """
        Parse a Jalali datetime string and convert it to a datetime.datetime object.
        """
        try:
            j_year, j_month, j_day = map(int, data.split("/"))
            jalali_date = jdatetime.date(j_year, j_month, j_day)
            gregorian_date = jalali_date.togregorian()
            return gregorian_date
        except (ValueError, TypeError):
            raise serializers.ValidationError(
                "Invalid Jalali datetime format. Use YYYY-MM-DD HH:MM:SS."
            )


class LimitedLengthCharField(serializers.CharField):
    def __init__(self, *args, max_output_length=None, **kwargs):
        super().__init__(*args, **kwargs)
        self.max_output_length = max_output_length

    def to_representation(self, value):
        value = super().to_representation(value)
        if str(value).startswith("096"):
            return value
        if self.max_output_length is not None and len(value) > self.max_output_length:
            return value[: self.max_output_length]
        return value


class NormalizedCharField(serializers.CharField):
    def to_internal_value(self, data):
        value = super().to_internal_value(data)
        return persian_normalize(value)


class DynamicRelatedField(RelatedField):
    def __init__(self, serializer_path=None, **kwargs):
        assert serializer_path is not None, (
            "The `serializer_path` argument is required."
        )
        assert kwargs["read_only"], (
            "Currently only readonly fields are supported for DynamicRelatedField"
        )
        self.serializer_path = serializer_path
        super().__init__(**kwargs)

    @cached_property
    def serializer_object(self):
        serializer_class = import_string(self.serializer_path)
        return serializer_class()

    def to_representation(self, obj):
        return self.serializer_object.to_representation(obj)

    def to_internal_value(self, data):
        return None
