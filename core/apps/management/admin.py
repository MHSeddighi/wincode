from django.contrib import admin
from django.contrib.admin.models import LogEntry
from django_celery_results.models import GroupResult, TaskResult
from jalali_date.admin import ModelAdminJalaliMixin

from .models import LoadDataRecord


class LoadDataAdmin(ModelAdminJalaliMixin, admin.ModelAdmin):
    change_list_template = "loaddata_changelist.html"

    def get_readonly_fields(self, request, obj=None):
        if obj:
            return ("created", "file", "status", "log")
        return ("created", "status", "log")

    def has_delete_permission(self, request, obj=None):
        return False

    def has_change_permission(self, request, obj=None):
        return False


class LogEntryAdmin(ModelAdminJalaliMixin, admin.ModelAdmin):
    list_display = (
        "action_time",
        "user",
        "content_type",
        "object_id",
        "object_repr",
        "action_flag",
        "change_message",
    )
    list_filter = ("action_time", "user", "content_type", "action_flag")
    search_fields = ("object_repr", "change_message")
    date_hierarchy = "action_time"
    readonly_fields = (
        "action_time",
        "user",
        "content_type",
        "object_id",
        "object_repr",
        "action_flag",
        "change_message",
    )

    def has_add_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False

    def has_change_permission(self, request, obj=None):
        return False


admin.site.register(LoadDataRecord, LoadDataAdmin)
admin.site.register(LogEntry, LogEntryAdmin)

admin.site.unregister(TaskResult)
admin.site.unregister(GroupResult)
