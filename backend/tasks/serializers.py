from rest_framework import serializers
from .models import Task


class TaskSerializer(serializers.ModelSerializer):
    owner = serializers.CharField(source="user.username", read_only=True)

    class Meta:
        model = Task
        fields = ["id", "user", "owner", "title", "description", "priority",
                  "status", "due_date", "created_at", "updated_at"]
        read_only_fields = ["id", "user", "created_at", "updated_at"]
