import jdatetime
from django.contrib.postgres.indexes import GinIndex
from django.db import models


class Operator(models.Model):
    name = models.CharField(max_length=255, verbose_name="نام")

    class Meta:
        verbose_name = "بهره بردار"
        verbose_name_plural = "بهره برداران"

    def __str__(self):
        return self.name


class MatchStatus(models.TextChoices):
    NEW_PREFIX = "new_prefix", "پیش شماره جدید"
    LENGTH_FIX = "length_fix", "اصلاح طول ارقام"
    EDIT_PREFIX = "edit_prefix", "ویرایش پیش شماره"
    OPERATOR_CHANGE = "operator_change", "تغییر بهره بردار"
    NO_ACTION = "no_action", "بدون اقدام"


class MatchCase(models.Model):
    old_range_min = models.PositiveSmallIntegerField(
        verbose_name="کمینه طول ارقام فعلی"
    )
    old_range_max = models.PositiveSmallIntegerField(
        verbose_name="بیشینه طول ارقام فعلی"
    )

    new_range_min = models.PositiveSmallIntegerField(
        verbose_name="کمینه طول ارقام جدید"
    )
    new_range_max = models.PositiveSmallIntegerField(
        verbose_name="بیشینه طول ارقام جدید"
    )

    match_operator = models.BooleanField(
        default=False, verbose_name="مطابقت با بهره بردار"
    )

    result_status = models.CharField(
        max_length=15,
        choices=MatchStatus.choices,
        default=MatchStatus.NO_ACTION,
        verbose_name="وضعیت نهایی",
    )
    result_range_min = models.PositiveSmallIntegerField(
        verbose_name="کمینه طول ارقام نهایی"
    )
    result_range_max = models.PositiveSmallIntegerField(
        verbose_name="بیشینه طول ارقام نهایی"
    )

    class Meta:
        verbose_name = "مورد مطابقت"
        verbose_name_plural = "موارد مطابقت"

    def __str__(self):
        return f"{self.old_range_min}-{self.old_range_max} + {self.new_range_min}-{self.new_range_max} -> {self.result_range_min}-{self.result_range_max}"


class PrefixManager(models.Manager):
    def all_active(self):
        return self.filter(
            is_active=True, document__status__in=["pending", "confirmed"]
        )

    # def get_queryset(self):
    # qs = super(PrefixManager, self).get_queryset().annotate(full_code=Concat("region", "code"))
    # return qs


class Prefix(models.Model):
    objects = PrefixManager()

    document = models.ForeignKey(
        "documents.Document",
        on_delete=models.CASCADE,
        related_name="prefixes",
        verbose_name="سند",
        blank=True,
        null=True,
    )
    document_delete = models.ForeignKey(
        "documents.Document",
        on_delete=models.SET_NULL,
        related_name="deleted_prefixes",
        verbose_name="سند حذف",
        blank=True,
        null=True,
    )
    is_active = models.BooleanField(default=False, verbose_name="فعال")
    code = models.CharField(max_length=15, verbose_name="کد")
    region = models.CharField(
        max_length=15, blank=True, null=True, verbose_name="ناحیه"
    )
    state = models.CharField(
        max_length=255, blank=True, null=True, verbose_name="استان"
    )
    city = models.CharField(max_length=255, blank=True, null=True, verbose_name="شهر")
    operator = models.CharField(max_length=255, verbose_name="بهره بردار")
    system_type = models.CharField(
        max_length=255, blank=True, null=True, verbose_name="نوع سیستم"
    )
    center_type = models.CharField(
        max_length=255, blank=True, null=True, verbose_name="نوع مرکز"
    )
    center_name = models.CharField(
        max_length=255, blank=True, null=True, verbose_name="نام مرکز"
    )
    scpc = models.CharField(max_length=255, blank=True, null=True, verbose_name="SCPC")

    matched_status = models.CharField(
        max_length=15,
        choices=MatchStatus.choices,
        default=MatchStatus.NO_ACTION,
        verbose_name="وضعیت مطابقت",
    )
    matched_operator = models.ForeignKey(
        Operator,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="prefixes",
        verbose_name="بهره بردار مطابق",
    )
    matched_parent = models.ForeignKey(
        "self",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="children",
        verbose_name="پیش شماره مطابق",
    )

    range_min = models.PositiveSmallIntegerField(verbose_name="کمینه طول ارقام")
    range_max = models.PositiveSmallIntegerField(verbose_name="بیشینه طول ارقام")

    description = models.TextField(blank=True, verbose_name="توضیحات")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="تاریخ ایجاد")

    class Meta:
        verbose_name = "پیش شماره"
        verbose_name_plural = "پیش شماره ها"

        indexes = [GinIndex(fields=["code", "region", "state", "city", "operator"])]

    def __str__(self):
        return f"{self.region}{'-' if self.region else ''}{self.code}"

    def formatted_created_at(self):
        jalali_date_time = jdatetime.datetime.fromgregorian(datetime=self.created_at)
        return jalali_date_time.strftime("%Y/%m/%d %H:%M")

    formatted_created_at.short_description = "زمان ایجاد"
