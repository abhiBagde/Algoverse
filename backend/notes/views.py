from django.shortcuts import render
from .serializer import NoteCreateSerializer, ListNotesSerializer, NoteUpdateSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from .models import Notes
from django.shortcuts import get_object_or_404
from .services import DEFAULT_NOTES_PATH
import json


class ListNotes(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        notes = Notes.objects.filter(user=request.user)
        serializer = NoteCreateSerializer(notes, many=True)

        return Response(serializer.data, status=status.HTTP_200_OK)


class NoteView(APIView):
    permission_classes = [IsAuthenticated]

    def put(self, request, note_id):

        note = get_object_or_404(Notes, noteId=note_id, user=request.user)
        serializer = NoteUpdateSerializer(note, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, note_id):
        note = Notes.objects.get(noteId=note_id)
        note.delete()
        return Response({"message": "note deleted"}, status=status.HTTP_202_ACCEPTED)


class CreateNote(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = NoteCreateSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(user=request.user)

            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


def create_default_notes(user):

    with open(DEFAULT_NOTES_PATH, encoding="utf-8") as file:
        notes = json.load(file)

    for note in notes:

        Notes.objects.create(
            user=user,
            title=note["title"],
            content=note["content"],
        )
