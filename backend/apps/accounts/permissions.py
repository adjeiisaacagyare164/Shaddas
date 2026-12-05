from rest_framework.permissions import BasePermission


class IsOwnerOrAdmin(BasePermission):
    message = 'Platform owner or administrator access is required.'

    def has_permission(self, request, view):
        user = request.user
        return bool(
            user
            and user.is_authenticated
            and user.is_active
            and (getattr(user, 'role', None) in ('owner', 'admin') or user.is_superuser)
        )
