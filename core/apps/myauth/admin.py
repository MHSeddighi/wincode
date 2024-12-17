from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from jalali_date.admin import ModelAdminJalaliMixin

from .forms import UserChangeForm
from .models import User


class UserAdmin(ModelAdminJalaliMixin, BaseUserAdmin):
    fieldsets = BaseUserAdmin.fieldsets + ((None, {"fields": ("phone", "avatar")}),)
    form = UserChangeForm

    def has_delete_permission(self, request, obj=None):
        return False


admin.site.register(User, UserAdmin)
