from django.db import models
from uuid import uuid4


class Document(models.Model):
    class Status(models.TextChoices):
        DRAFT = 'draft', 'پیش نویس'
        INITIATED = 'initiated', 'آغاز شده'
        PENDING = 'pending', 'در انتظار'
        CONFIRMED = 'confirmed', 'تایید شده'
        REJECTED = 'rejected', 'رد شده'

    number = models.PositiveBigIntegerField(unique=True, null=True, blank=True, verbose_name='شماره سند')
    uuid = models.UUIDField(unique=True, editable=False, default=uuid4, verbose_name='شناسه سند')
    signed_at = models.DateTimeField(null=True, blank=True, verbose_name='تاریخ امضا')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='تاریخ ایجاد')
    creator = models.ForeignKey('myauth.User', on_delete=models.SET_NULL, null=True, blank=True, related_name='documents', verbose_name='کاربر ثبت')
    status = models.CharField(max_length=15, choices=Status.choices, default=Status.INITIATED, verbose_name='وضعیت')
    data_file = models.FileField(upload_to='documents/data', null=True, blank=True, verbose_name='فایل داده')
    signed_file = models.FileField(upload_to='documents/signed', null=True, blank=True, verbose_name='فایل امضا')

    class Meta:
        verbose_name = "سند"
        verbose_name_plural = "اسناد"

    def __str__(self):
        return str(self.number)
