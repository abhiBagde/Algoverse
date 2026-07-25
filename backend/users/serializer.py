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

class UserGoogleRegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["email", "username", "google_id"]

    def create(self,validated_data):
        user = User(**validated_data)
        user.set_unusable_password()
        user.save()
        return user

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
