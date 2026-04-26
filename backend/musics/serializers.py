from rest_framework import serializers

from common.serializers import BaseMusicSerializer
from artists.serializers import ArtistListSerializer
from .models import Music


class MusicListSerializer(BaseMusicSerializer):
    artist = ArtistListSerializer(read_only=True)
    detail_url = serializers.HyperlinkedIdentityField(
        view_name='musics:music-retrieve',
        lookup_field='slug'
    )

    class Meta(BaseMusicSerializer.Meta):
        model = Music
        fields = BaseMusicSerializer.Meta.fields + ['artist', 'detail_url']


class MusicRetrieveSerializer(BaseMusicSerializer):
    artist = ArtistListSerializer(read_only=True)
    related_musics = MusicListSerializer(many=True, read_only=True)

    class Meta(BaseMusicSerializer.Meta):
        model = Music
        fields = BaseMusicSerializer.Meta.fields + ['artist', 'related_musics']
