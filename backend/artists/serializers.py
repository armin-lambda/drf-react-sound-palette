from rest_framework import serializers

from common.serializers import BaseArtistSerializer, BaseMusicSerializer
from musics.models import Music
from .models import Artist


class ArtistListSerializer(BaseArtistSerializer):
    detail_url = serializers.HyperlinkedIdentityField(
        view_name='artists:artist-retrieve',
        lookup_field='slug'
    )

    class Meta(BaseArtistSerializer.Meta):
        model = Artist
        fields = BaseArtistSerializer.Meta.fields + ['detail_url']


class ArtistRetrieveSerializer(BaseArtistSerializer):
    musics_count = serializers.SerializerMethodField(read_only=True)
    music_list_url = serializers.HyperlinkedIdentityField(
        view_name='artists:artist-music-list',
        lookup_field='slug'
    )

    class Meta(BaseArtistSerializer.Meta):
        model = Artist
        fields = BaseArtistSerializer.Meta.fields + ['musics_count', 'music_list_url']
    
    def get_musics_count(self, obj):
        return obj.get_musics_count()


class ArtistMusicListSerializer(BaseMusicSerializer):
    detail_url = serializers.HyperlinkedIdentityField(
        view_name='musics:music-retrieve',
        lookup_field='slug'
    )

    class Meta(BaseMusicSerializer):
        model = Music
        fields = BaseMusicSerializer.Meta.fields + ['detail_url']
