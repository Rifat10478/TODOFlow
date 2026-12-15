from django.db.models import Q
from rest_framework import permissions, viewsets

from .models import Task
from .permissions import IsOwnerOrReadOnly
from .serializers import TaskSerializer


class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrReadOnly]

    def get_queryset(self):
        # A user only ever sees their own tasks.
        qs = Task.objects.filter(user=self.request.user)

        status_param = self.request.query_params.get("status")
        if status_param:
            s = status_param.lower()
            if s in ("completed", "complete", "true", "1", "done"):
                qs = qs.filter(status=True)
            elif s in ("pending", "false", "0", "todo"):
                qs = qs.filter(status=False)

        priority = self.request.query_params.get("priority")
        if priority:
            qs = qs.filter(priority=priority.upper())

        search = self.request.query_params.get("search") or self.request.query_params.get("q")
        if search:
            qs = qs.filter(Q(title__icontains=search) | Q(description__icontains=search))

        return qs

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
