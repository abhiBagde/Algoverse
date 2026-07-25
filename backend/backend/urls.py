from django.contrib import admin
from django.urls import path, include
from LLMText.views import LLMText
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from algorithm.views import DataStructure , AlgorithmData

urlpatterns = [
    path("api/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("user/requestaccesstoken", TokenRefreshView.as_view(), name="token_refresh"),
    path("user/", include("users.urls")),
    path("notes/", include("notes.urls")),
    path("api/gentext/", LLMText, name="LLMText"),
    path("algorithm/<str:algorithm>/",AlgorithmData.as_view(),name="algorithm_details"),
    path("datastructure/<str:dataStructure>/",DataStructure.as_view(),name="DataStructure_details"),
    path("admin/", admin.site.urls),
    path('accounts/', include('allauth.urls')),
]
