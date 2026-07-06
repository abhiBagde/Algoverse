from rest_framework import serializers
from .models import Notes


class NoteCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notes
        fields = [
            "noteId",
            "title",
            "content",
        ]


class NoteUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notes
        fields = ["content"]


class ListNotesSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notes
        fields = ["title", "updated_at"]
