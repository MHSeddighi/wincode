from django.urls import path

from . import views

urlpatterns = [
    path("token", views.TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("token/refresh", views.TokenRefreshView.as_view(), name="token_refresh"),
    path("token/verify", views.TokenVerifyView.as_view(), name="token_verify"),
    path("profile", views.UserProfile.as_view(), name="user_profile"),
]
