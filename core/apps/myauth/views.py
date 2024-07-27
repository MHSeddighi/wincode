from rest_framework import generics, permissions

from .models import User
from .serializers import UserProfile


class UserProfile(generics.RetrieveAPIView):
    serializer_class = UserProfile
    queryset = User.objects.all()
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user
