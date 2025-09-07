from django.urls import path
from .views import RegisterViews, LoginView, LogoutView,ProfileView,PredictResult
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path("api/v1/auth/register", RegisterViews.as_view(), name='register'),
    path("api/v1/auth/login", LoginView.as_view(), name="login"),
    path("api/v1/auth/logout", LogoutView.as_view(), name="logout"),
    path("api/v1/auth/token-refresh", TokenRefreshView.as_view(), name="refresh_access_token"),
    path("api/v1/auth/get-me",ProfileView.as_view(),name="profile"),
    path("api/v1/user/predict",PredictResult.as_view(),name="predict")
]
