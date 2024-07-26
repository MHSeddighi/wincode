from django.contrib import admin
from jalali_date.admin import ModelAdminJalaliMixin

from .models import LoadDataRecord


class LoadDataAdmin(ModelAdminJalaliMixin, admin.ModelAdmin):
    change_list_template = 'loaddata_changelist.html'
    
    def get_readonly_fields(self, request, obj=None):
        if obj:
            return ('created', 'file', 'status', 'log')
        return ('created', 'status', 'log')
    
    def has_delete_permission(self, request, obj=None):
        return False
    
    def has_change_permission(self, request, obj=None):
        return False

    
admin.site.register(LoadDataRecord, LoadDataAdmin)
