from django.conf import settings
from django.http import JsonResponse, HttpResponse
import requests, base64
from rest_framework.response import Response
from rest_framework.decorators import api_view


@api_view(["GET"])
def LLMText(request):
    invoke_url = "https://integrate.api.nvidia.com/v1/chat/completions"
    stream = False
    
    def read_b64(path):
        with open(path, "rb") as f:
            return base64.b64encode(f.read()).decode()

    headers = {
    "Authorization": f"Bearer {settings.GEMINI_API_KEY}",
    "Accept": "text/event-stream" if stream else "application/json"
    }

    payload = {
    "model": "google/diffusiongemma-26b-a4b-it",
    "messages": [{"role":"user","content":"give 30 words approx (only textno specification of what it is) that would give only one of the[suggest/motivate/give tips/thought of the day] for data structure andalgorithm"}],
    "max_tokens": 400,
    "temperature": 1.00,
    "top_p": 0.95,
    "stream": False,
    "chat_template_kwargs": {"enable_thinking":False},
    }
    response = requests.post(invoke_url, headers=headers, json=payload,stream=stream)
    data = response.json()
    content = data["choices"][0]["message"]["content"]
    if stream:
        for line in response.iter_lines():
            if line:
                print(line.decode("utf-8"))
    else:
        print(response.json)
        return Response({
                "content": content
            })    
