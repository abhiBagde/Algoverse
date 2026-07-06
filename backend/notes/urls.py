from django.contrib import admin
from django.urls import path
from .views import CreateNote, ListNotes, NoteView

urlpatterns = [
    path("<uuid:note_id>/", NoteView.as_view(), name="note_functions"),
    path("createnote/", CreateNote.as_view(), name="create_note"),
    path("notelist/", ListNotes.as_view(), name="list_note"),
]
