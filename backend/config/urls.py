from django.contrib import admin
from django.conf import settings
from django.conf.urls.static import static
from django.urls import path, include


urlpatterns = [
    # Django admin panel
    path('admin/', admin.site.urls),

    # Local apps
    path('api/artists/', include('artists.urls', namespace='artists')),
    path('api/musics/', include('musics.urls', namespace='musics')),
]

if settings.DEBUG:
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
