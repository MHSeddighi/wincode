from django.contrib import admin
from jalali_date.admin import ModelAdminJalaliMixin

from .models import Prefix


class PrefixAdmin(ModelAdminJalaliMixin, admin.ModelAdmin):
    list_display = (
        "region",
        "state",
        "city",
        "operator",
        "system_type",
        "center_type",
        "center_name",
        "scpc",
        "range_min",
        "range_max",
        "matched_status",
        "description",
        "created_at",
    )


admin.site.register(Prefix, PrefixAdmin)
