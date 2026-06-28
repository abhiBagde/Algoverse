from django.conf import settings
from django.http import JsonResponse, HttpResponse
import requests, base64
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
import random
from datetime import datetime
from rest_framework.permissions import AllowAny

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
    invoke_url = "https://integrate.api.nvidia.com/v1/chat/completions"
    stream = False

    def read_b64(path):
        with open(path, "rb") as f:
            return base64.b64encode(f.read()).decode()

    headers = {
        "Authorization": f"Bearer {settings.GEMINI_API_KEY}",
        "Accept": "text/event-stream" if stream else "application/json",
    }

    payload = {
        "model": "google/diffusiongemma-26b-a4b-it",
        "messages": [
            {
                "role": "user",
                "content": f"""

Possible styles:
- motivational
- practical
- philosophical
- debugging wisdom
- interview advice
Generate 30 words of content from one of the above styles for programming and data structure and algorithms students (do not specify anything just plain text)
""",
            }
        ],
        "max_tokens": 1000,
        "temperature": 1.3,
        "top_p": 0.95,
        "stream": False,
        "chat_template_kwargs": {"enable_thinking": False},
    }
    print(topic)
    response = requests.post(invoke_url, headers=headers, json=payload, stream=stream)
    data = response.json()
    print(data)
    content = data["choices"][0]["message"]["content"]
    if stream:
        for line in response.iter_lines():
            if line:
                print(line.decode("utf-8"))
    else:
        print(response.json)
        return Response({"content": content})
