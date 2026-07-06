from rest_framework import serializers
from .models import User


class UserAvatarUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["profileAvatar"]


class UserDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["username", "email", "profileAvatar"]


class UserRegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["email", "username", "password"]
        extra_kwargs = {"password": {"write_only": True}}

    def validate(self, attrs):
        if attrs["username"] == attrs["email"]:
            raise serializers.ValidationError("Username and Email cannot be similar")
        return attrs

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)
