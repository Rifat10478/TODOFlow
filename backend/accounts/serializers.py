from django.contrib.auth.models import User
from rest_framework import serializers

from .models import Profile


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model = User
        fields = ["id", "username", "email", "first_name", "last_name", "password"]

    def validate_username(self, value):
        if User.objects.filter(username__iexact=value).exists():
            raise serializers.ValidationError("That username is already taken.")
        return value

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        Profile.objects.get_or_create(user=user)
        return user


class UserSerializer(serializers.ModelSerializer):
    avatar = serializers.ImageField(
        source="profile.avatar", required=False, allow_null=True
    )

    class Meta:
        model = User
        fields = ["id", "username", "email", "first_name", "last_name", "avatar", "date_joined"]
        read_only_fields = ["id", "date_joined"]

    def to_representation(self, instance):
        # Ensure a profile exists so `avatar` never errors for legacy users.
        Profile.objects.get_or_create(user=instance)
        return super().to_representation(instance)

    def update(self, instance, validated_data):
        profile_data = validated_data.pop("profile", {})
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        if "avatar" in profile_data:
            profile, _ = Profile.objects.get_or_create(user=instance)
            profile.avatar = profile_data["avatar"]
            profile.save()
            instance.profile = profile  # refresh cached relation for the response
        return instance
