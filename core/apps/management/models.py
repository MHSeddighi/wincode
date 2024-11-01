import jdatetime
from django.db import models
from django.utils import timezone


class LoadDataRecord(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "در انتظار"
        SUCCESS = "success", "موفق"
        FAILURE = "failure", "ناموفق"

    file = models.FileField(upload_to="management/data", verbose_name="فایل پشتیبان")
    created = models.DateTimeField(auto_now_add=True, verbose_name="تاریخ ایجاد")
    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.PENDING,
        verbose_name="وضعیت",
    )
    log = models.TextField(blank=True, null=True, verbose_name="گزارش")

    class Meta:
        verbose_name = "درخواست بازیابی"
        verbose_name_plural = "درخواست های بازیابی"

    def __str__(self):
        jcreated = jdatetime.datetime.fromgregorian(
            datetime=timezone.make_naive(self.created)
        )
        return f'{jcreated.strftime("%Y/%m/%d %H:%M:%S")}'
