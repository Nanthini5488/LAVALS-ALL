from rest_framework import serializers
from .models import User
import bcrypt

class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['username', 'password', 'role']

    def create(self, validated_data):
        password = validated_data.pop('password')
        hashed = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

        user = User(**validated_data)
        user.password = hashed.decode('utf-8')
        user.save()
        return user