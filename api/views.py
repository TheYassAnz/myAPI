from django.shortcuts import HttpResponse
from api.models import User
from rest_framework.views import APIView
from rest_framework.response import Response
from api.serializers import UserSerializer

from rest_framework.viewsets import ModelViewSet


# Create your views here.

def index(request):
    return HttpResponse("Hello, world. You're at the polls index.")

class UserViewSet(ModelViewSet):

    serializer_class = UserSerializer

    def get_queryset(self):
        return User.objects.all()