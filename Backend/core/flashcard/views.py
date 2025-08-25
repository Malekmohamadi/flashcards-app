from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from django.contrib.auth.models import User
from django.contrib.auth.hashers import make_password
from .models import FlashCard
from .serializers import FlashCardSerializer
from django.shortcuts import get_object_or_404

class FlashCardListCreate(APIView):
    permission_classes = [permissions.IsAuthenticated]  # فقط کاربر لاگین شده

    def get(self, request):
        flashcards = FlashCard.objects.filter(user=request.user)
        serializer = FlashCardSerializer(flashcards, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = FlashCardSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
class FlashCardDetail(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request, id):
        flashcard = get_object_or_404(FlashCard, user=request.user, id=id)
        flashcard.delete()
        return Response({"message": "FlashCard با موفقیت حذف شد"}, status=status.HTTP_204_NO_CONTENT)
    
    def put(self, request, id):
        flashcard = get_object_or_404(FlashCard, user=request.user, id=id)
        serializer = FlashCardSerializer(instance=flashcard, data=request.data)
        
        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response({"message": "FlashCard با موفقیت ویرایش شد"}, status=status.HTTP_200_OK)
