from rest_framework import permissions


class IsOwnerOrReadOnly(permissions.BasePermission):
    """Object-level guard: only the task owner may view/edit/delete it."""
    def has_object_permission(self, request, view, obj):
        return obj.user == request.user
