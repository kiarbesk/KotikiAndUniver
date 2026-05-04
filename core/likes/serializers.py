from rest_framework import serializers
from .models import Like


class LikeSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Like
        fields = ('id', 'username', 'target_type', 'target_id', 'created_at')
        read_only_fields = ('id', 'username', 'created_at')
