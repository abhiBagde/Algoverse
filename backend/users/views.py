from django.shortcuts import render
from rest_framework.response import Response
# Create your views here.
def register(request):
    "hello"
    return render(request,"reg.html");

