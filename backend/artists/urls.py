from django.urls import path

from . import views


app_name = 'artists'
urlpatterns = [
    path('', views.ArtistListView.as_view(), name='artist-list'),
    path('<slug:slug>/', views.ArtistRetrieveView.as_view(), name='artist-retrieve'),
    path('<slug:slug>/musics/', views.ArtistMusicListView.as_view(), name='artist-music-list'),
]
