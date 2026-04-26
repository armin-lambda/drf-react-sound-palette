from django.shortcuts import get_object_or_404
from rest_framework import generics, filters

from musics.models import Music
from .models import Artist
from .serializers import (
    ArtistListSerializer,
    ArtistRetrieveSerializer,
    ArtistMusicListSerializer,
)


class ArtistListView(generics.ListAPIView):
    serializer_class = ArtistListSerializer
    queryset = Artist.objects.all()
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'slug']


class ArtistRetrieveView(generics.RetrieveAPIView):
    serializer_class = ArtistRetrieveSerializer
    queryset = Artist.objects.all()
    lookup_field = 'slug'


class ArtistMusicListView(generics.ListAPIView):
    serializer_class = ArtistMusicListSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'slug']
    lookup_field = 'slug'

    def get_queryset(self):
        artist = get_object_or_404(Artist, slug=self.kwargs.get('slug'))
        return Music.objects.filter(artist=artist)
