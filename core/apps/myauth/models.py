from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    phone = models.CharField(
        max_length=255, blank=True, null=True, verbose_name="شماره تماس"
    )
    avatar = models.ImageField(
        upload_to="users/avatars", blank=True, null=True, verbose_name="تصویر پروفایل"
    )

    class Meta:
        verbose_name = "کاربر"
        verbose_name_plural = "کاربران"

    def __str__(self):
        return self.username
