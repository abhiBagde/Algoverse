from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from django.contrib.auth import authenticate
from .serializer import (
    UserRegisterSerializer,
    UserAvatarUpdateSerializer,
    UserDataSerializer,UserGoogleRegisterSerializer
)
from rest_framework.permissions import AllowAny, IsAuthenticated
from .models import User
from rest_framework_simplejwt.tokens import RefreshToken
from notes.views import create_default_notes
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests
from django.conf import settings
from django.contrib.auth.hashers import make_password
import requests
# Create your views here.


class AvatarPatch(APIView):
    permission_classes = [AllowAny]

    def patch(self, request):
        serializer = UserAvatarUpdateSerializer(
            request.user, data=request.data, partial=True
        )
        if serializer.is_valid():
            serializer.save()

            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class AvatarList(APIView):

    permission_classes = [AllowAny]

    def get(self, request):
        avatars = []
        for filename, label in User.AVATAR_CHOICES:
            avatars.append(
                {
                    "name": filename,
                    "url": request.build_absolute_uri(f"/static/avatars/{filename}"),
                }
            )

        return Response(avatars)


class SignIn(APIView):

    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")

        try:
            db_user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response(
                {"error": "The Email is not registered"},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        user = authenticate(username=db_user.username, password=password)
        if user is None:
            return Response(
                {"error": "Wrong email or password."},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        refresh = RefreshToken.for_user(user)

        return Response(
            {
                "refresh": str(refresh),
                "access": str(refresh.access_token),
                "username": user.username,
                "avatar": user.profileAvatar,
            }
        )


class UserData(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = UserDataSerializer(request.user)
        return Response(serializer.data)

class GoogleLogin(APIView):
    permission_classes=[AllowAny]
    def post(self,request):
        
        access_token = request.data.get("access_token")
        response = requests.get(
    "https://www.googleapis.com/oauth2/v3/userinfo",
    headers={
        "Authorization": f"Bearer {access_token}"}) 
        
        google_user = response.json()
        
        email = google_user["email"]
        google_id = google_user["sub"]
        name = google_user["given_name"]

        user = User.objects.filter(email = email).first()

        if user:
            if not user.google_id:
                user.google_id = google_id
                user.save()
                
        else : 
            
            serializer = UserGoogleRegisterSerializer(data = {"email" : email,"username" :name,"google_id": google_id})
            if not serializer.is_valid():
                print(serializer.errors)
                return Response(serializer.errors, status=400)
            user = serializer.save()
            
            create_default_notes(user)

        refresh = RefreshToken.for_user(user)
        return Response(
            {
                "refresh": str(refresh),
                "access": str(refresh.access_token),
            }
        )
class UserRegister(APIView):
    permission_classes = [AllowAny]

    def post(self, request):

        serializer = UserRegisterSerializer(data=request.data)

        if serializer.is_valid():
            user = serializer.save()

            create_default_notes(user)
            refresh = RefreshToken.for_user(user)

            tokens = {"refresh": str(refresh), "access": str(refresh.access_token)}

            data = serializer.data
            data.update(tokens)

            return Response(data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
