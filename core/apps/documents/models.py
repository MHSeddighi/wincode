from uuid import uuid4

from django.db import models


class DocumentManager(models.Manager):
    def next_number(self):
        return (self.aggregate(models.Max("number"))["number__max"] or 0) + 1

    def max_number(self):
        return self.aggregate(models.Max("number"))["number__max"] or 0

    def all_active(self):
        return self.filter(
            status__in=[Document.Status.PENDING, Document.Status.CONFIRMED]
        )


class Document(models.Model):
    objects = DocumentManager()

    class Status(models.TextChoices):
        DRAFT = "draft", "پیش نویس"
        INITIATED = "initiated", "آغاز شده"
        PENDING = "pending", "در انتظار"
        CONFIRMED = "confirmed", "تایید شده"
        REJECTED = "rejected", "رد شده"

    class Execution(models.TextChoices):
        NOT_EXECUTED = "not_executed", "اجرا نشده"
        EXECUTED = "executed", "اجرا شده"

    class Source(models.TextChoices):
        MANUAL = "manual", "دستی"
        IMPORT = "import", "فایل"
        INITIAL = "initial", "ابتدایی"

    number = models.PositiveBigIntegerField(
        unique=True, null=True, blank=True, verbose_name="شماره سند"
    )
    uuid = models.UUIDField(
        unique=True, editable=False, default=uuid4, verbose_name="شناسه سند"
    )
    signed_at = models.DateTimeField(null=True, blank=True, verbose_name="تاریخ امضا")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="تاریخ ایجاد")
    creator = models.ForeignKey(
        "myauth.User",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="documents",
        verbose_name="کاربر ثبت",
    )
    status = models.CharField(
        max_length=15,
        choices=Status.choices,
        default=Status.INITIATED,
        verbose_name="وضعیت",
    )
    execution = models.CharField(
        max_length=15,
        choices=Execution.choices,
        default=Execution.NOT_EXECUTED,
        verbose_name="وضعیت اجرا",
    )
    exec_at = models.DateTimeField(null=True, blank=True, verbose_name="تاریخ اجرا")
    data_file = models.FileField(
        upload_to="documents/data", null=True, blank=True, verbose_name="فایل داده"
    )
    signed_file = models.FileField(
        upload_to="documents/signed", null=True, blank=True, verbose_name="فایل امضا"
    )
    source = models.CharField(
        max_length=15,
        choices=Source.choices,
        default=Source.INITIAL,
        verbose_name="منبع",
    )

    def state(self):
        if self.execution == Document.Execution.EXECUTED:
            return self.execution
        return self.status

    class Meta:
        verbose_name = "سند"
        verbose_name_plural = "اسناد"

    def __str__(self):
        return str(self.number)
