from django.contrib import admin
from django.urls import path, include
from .views import UserRegister, AvatarList, AvatarPatch, SignIn, UserData,GoogleLogin

urlpatterns = [
    path("signin/", SignIn.as_view(), name="user_signin"),
    path("register/", UserRegister.as_view(), name="user_register"),
    path("avatars/", AvatarList.as_view(), name="avatars_list"),
    path("avatarpatch/", AvatarPatch.as_view()),
    path("data/", UserData.as_view(), name="user_data"),
    path("google-login/", GoogleLogin.as_view()),
]
