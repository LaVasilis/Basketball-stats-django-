# players/serializers.py
from rest_framework import serializers
from django.contrib.auth.models import User
from .models import UploadedFile,Player

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User  # ✅ Use the correct Django User model
        fields = ["id", "username", "email"]



class FileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UploadedFile
        fields = '__all__'
class PlayerSerializer(serializers.ModelSerializer):  
    class Meta:
        model = Player
        fields = '__all__'  



from rest_framework import serializers
from django.contrib.auth.models import User

class UserUpdateSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=False)
    
    class Meta:
        model = User
        fields = ('username', 'email', 'password')

    def update(self, instance, validated_data):
        if 'password' in validated_data:
            instance.set_password(validated_data.pop('password'))
        return super().update(instance, validated_data)
