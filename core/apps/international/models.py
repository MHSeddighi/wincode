from django.contrib.postgres.indexes import GinIndex
from django.db import models


class I18nPrefix(models.Model):
    is_active = models.BooleanField(default=True, verbose_name="فعال")

    zone = models.CharField(max_length=255, verbose_name="منطقه")
    code = models.CharField(max_length=15, verbose_name="کد منطقه")
    region = models.CharField(
        max_length=15, blank=True, null=True, verbose_name="کد"
    )
    country = models.CharField(
        max_length=255, blank=True, null=True, verbose_name="کشور"
    )
    location = models.CharField(
        max_length=255, blank=True, null=True, verbose_name="محل"
    )
    operator = models.CharField(
        max_length=255, verbose_name="بهره بردار", blank=True, null=True
    )
    type = models.CharField(max_length=255, blank=True, null=True, verbose_name="نوع")
    sub_type = models.CharField(
        max_length=255, blank=True, null=True, verbose_name="زیر نوع"
    )

    range_min = models.PositiveSmallIntegerField(
        verbose_name="کمینه طول ارقام", blank=True, null=True
    )
    range_max = models.PositiveSmallIntegerField(
        verbose_name="بیشینه طول ارقام", blank=True, null=True
    )

    description = models.TextField(null=True, blank=True, verbose_name="توضیحات")
    updated_at = models.DateTimeField(verbose_name="بروزرسانی")

    reference_number = models.CharField(
        max_length=255, blank=True, null=True, verbose_name="شماره ارجاع"
    )
    document_number = models.PositiveBigIntegerField(
        null=True, blank=True, verbose_name="شماره سند"
    )

    class Meta:
        verbose_name = "پیش شماره"
        verbose_name_plural = "پیش شماره ها"

        indexes = [
            GinIndex(fields=["code", "region", "country", "location", "operator"])
        ]

    def __str__(self):
        return f"{self.region}{'-' if self.region else ''}{self.code}"
