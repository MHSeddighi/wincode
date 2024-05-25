from django.contrib import admin
from jalali_date.admin import ModelAdminJalaliMixin

from .models import Document


class DocumentAdmin(ModelAdminJalaliMixin, admin.ModelAdmin):
    list_display = ('number', 'status', 'creator')
    search_fields = ('number',)


admin.site.register(Document, DocumentAdmin)
