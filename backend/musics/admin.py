from django.contrib import admin

from .models import Music # , Genre


# @admin.register(Genre)
# class GenreAdmin(admin.ModelAdmin):
#     list_display = ['id', 'name', 'created_at']
#     list_filter = ['created_at']
#     exclude = ['slug']
#     search_fields = ['name', 'slug']


@admin.register(Music)
class MusicAdmin(admin.ModelAdmin):
    list_display = ['id', 'artist', 'name', 'created_at', 'updated_at']
    list_filter = ['artist', 'name', 'created_at', 'updated_at']
    exclude = ['slug']
    search_fields = ['name', 'slug']
    ordering = ['name']
