from django.contrib.auth.models import Permission
from rest_framework import permissions


class Can(permissions.BasePermission):
    def has_perm(self, user, perm):
        query = None
        if not user.is_active:
            query = Permission.objects.none()
        elif user.is_superuser:
            query = Permission.objects.all()
        else:
            query = user.user_permissions.all() | Permission.objects.filter(
                group__user=user
            )

        return query.filter(codename=perm).exists()

    def has_permission(self, request, view):
        if not hasattr(view, "can"):
            return True
        if callable(view.can):
            return view.can(request)
        else:
            return self.has_perm(request.user, view.can)
