from django.urls import path

from . import views


app_name = 'musics'
urlpatterns = [
    path('', views.MusicListView.as_view(), name='music-list'),
    path('<slug:slug>/', views.MusicRetrieveView.as_view(), name='music-retrieve'),
]
