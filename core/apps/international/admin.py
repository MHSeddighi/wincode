from django.contrib import admin
from jalali_date.admin import ModelAdminJalaliMixin

from .models import I18nPrefix


class PrefixAdmin(ModelAdminJalaliMixin, admin.ModelAdmin):
    # list_display = (
    #     "code",
    #     "region",
    #     "state",
    #     "city",
    #     "operator",
    #     "system_type",
    #     "center_type",
    #     "center_name",
    #     "scpc",
    #     "range_min",
    #     "range_max",
    #     "matched_status",
    #     "description",
    #     "created_at",
    # )
    # search_fields = ("code", "region", "operator")
    pass


admin.site.register(I18nPrefix, PrefixAdmin)
