import json
from pathlib import Path

from .models import Notes

BASE_DIR = Path(__file__).resolve().parent

DEFAULT_NOTES_PATH = BASE_DIR / "defaults" / "defaultnote.json"
