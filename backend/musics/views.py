from rest_framework import generics, filters

from .serializers import MusicListSerializer, MusicRetrieveSerializer
from .models import Music


class MusicListView(generics.ListAPIView):
    serializer_class = MusicListSerializer
    queryset = Music.objects.all()
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'slug']


class MusicRetrieveView(generics.RetrieveAPIView):
    serializer_class = MusicRetrieveSerializer
    queryset = Music.objects.all()
    lookup_field = 'slug'
