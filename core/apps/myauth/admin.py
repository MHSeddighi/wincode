from .models import User
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.contrib import admin
from jalali_date.admin import ModelAdminJalaliMixin


class UserAdmin(ModelAdminJalaliMixin, BaseUserAdmin):
    fieldsets = BaseUserAdmin.fieldsets + (
        (None, {'fields': ('phone', 'avatar')}),
    )


admin.site.register(User, UserAdmin)
