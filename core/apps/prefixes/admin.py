from django.contrib import admin
from jalali_date.admin import ModelAdminJalaliMixin

from .models import Prefix


class PrefixAdmin(ModelAdminJalaliMixin, admin.ModelAdmin):
    pass


admin.site.register(Prefix, PrefixAdmin)
