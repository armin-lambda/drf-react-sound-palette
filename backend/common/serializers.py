from rest_framework import serializers

from artists.models import Artist
from musics.models import Music


class BaseArtistSerializer(serializers.ModelSerializer):
    class Meta:
        model = Artist
        fields = ['id', 'name', 'slug', 'image']


class BaseMusicSerializer(serializers.ModelSerializer):
    class Meta:
        model = Music
        fields = ['id', 'name', 'slug', 'image', 'audio']
