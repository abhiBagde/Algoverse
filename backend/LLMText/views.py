from django.conf import settings
from django.http import JsonResponse, HttpResponse
import requests, base64
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
import random
from datetime import datetime
from rest_framework.permissions import AllowAny
from google import genai

categories = [
    "motivation",
    "consistency",
    "discipline",
    "debugging",
    "Big O notation",
    "dynamic programming",
    "graphs",
    "trees",
    "problem solving",
    "recursion",
    "binary search",
    "greedy algorithms",
    "practice habits",
]
topic = random.choice(categories)


@api_view(["GET"])  # required for DRF
@permission_classes([AllowAny])
def LLMText(request):
    client = genai.Client()

    interaction = client.interactions.create(
        model="gemini-3.5-flash",
        input=f"""
    Possible styles:
- motivational
- practical
- philosophical
- debugging wisdom
- interview advice
Generate 30 words of content from one of the above styles for programming and data structure and algorithms students (do not specify anything just plain text)

    """,
    )

    content = interaction.output_text
    print(content)
    return Response({"content": content})
