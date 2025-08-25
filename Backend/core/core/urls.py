from django.urls import path
from flashcard.views import FlashCardListCreate, FlashCardDetail
from accounts.views import RegisterView, LoginView
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("login/", LoginView.as_view(), name="login"),
    path("flashcards/", FlashCardListCreate.as_view(), name="flashcards"),
    path("flashcard/<int:id>/", FlashCardDetail.as_view(), name="flashcard_detail"),
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
