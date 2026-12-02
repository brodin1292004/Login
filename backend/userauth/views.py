from rest_framework import generics, serializers
from rest_framework.permissions import AllowAny
from django.contrib.auth.models import User
from .models import Profile


class RegisterSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(write_only=True, required=False)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'image']
        extra_kwargs = {
            'password': {'write_only': True}
        }

    def create(self, validated_data):
        image = validated_data.pop('image', None)

        user = User.objects.create_user(**validated_data)

        Profile.objects.create(
            user=user,
            **({'image': image} if image else {})
        )

        return user


class RegisterAPIView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated


class ProfileAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        profile, created = Profile.objects.get_or_create(
            user=request.user
        )

        image_url = None

        if profile.image:
            image_url = request.build_absolute_uri(
                profile.image.url
            )

        return Response({
            "username": request.user.username,
            "email": request.user.email,
            "image": image_url
        })