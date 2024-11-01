import jdatetime
from django.db import models
from django.utils import timezone


def restore_path(instance, filename):
    name, *ext = filename.split(".")
    now = jdatetime.datetime.fromgregorian(
        datetime=timezone.make_naive(timezone.now())
    )
    new_name = f'{name}-{now.strftime("%Y%m%d%H%M%S")}'
    new_filename = '.'.join([new_name, *ext])
    return f"management/data/{new_filename}"


class LoadDataRecord(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "در انتظار"
        SUCCESS = "success", "موفق"
        FAILURE = "failure", "ناموفق"

    file = models.FileField(upload_to=restore_path, verbose_name="فایل پشتیبان")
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
