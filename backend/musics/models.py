import os
import re

from django.db import models
from django.urls import reverse
from django.core.validators import FileExtensionValidator
from django.core.exceptions import ValidationError
from django.utils.text import slugify

from artists.models import Artist
from utils.paths import get_music_image_and_audio_path


# class Genre(models.Model):
#     name = models.CharField(
#         max_length=200,
#         unique=True,
#         error_messages={
#             'unique': 'This name already exists.',
#         },
#     )
#     slug = models.CharField(
#         max_length=200,
#         unique=True,
#         error_messages={
#             'unique': 'This slug already exists.',
#         },
#     )
#     created_at = models.DateTimeField(auto_now_add=True)
#     updated_at = models.DateTimeField(auto_now=True)

#     class Meta:
#         ordering = ['name']
    
#     def __str__(self):
#         return self.name
    
#     def clean_name(self):
#         clean_name = self.name.strip().lower()

#         if re.search(r'\s{2,}', clean_name):
#             raise ValidationError('Too many spaces in name.')
        
#         if not re.match(r'^[a-zA-Z0-9]+(?: [a-zA-Z0-9]+)*$', clean_name):
#             raise ValidationError('This name is not correct.')
        
#         if Artist.objects.filter(name__iexact=clean_name).exclude(pk=self.pk).exists():
#             raise ValidationError('This name already exists.')

#     def clean(self):
#         self.clean_name()

#     def save(self, *args, **kwargs):
#         if not self.slug:
#             self.slug = slugify(self.name)

#         self.full_clean()
#         super().save(*args, **kwargs)


class Music(models.Model):
    artist = models.ForeignKey(
        Artist,
        on_delete=models.SET_NULL,
        null=True,
        related_name='musics',
    )
    name = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200)
    image = models.ImageField(
        blank=True,
        null=True,
        upload_to=get_music_image_and_audio_path,
        validators=[
            FileExtensionValidator(
                allowed_extensions=['png', 'jpg', 'jpeg'],
                message='Only .png/.jpg/.jpeg files.',
            ),
        ],
    )
    audio = models.FileField(
        upload_to=get_music_image_and_audio_path,
        validators=[
            FileExtensionValidator(
                allowed_extensions=['mp3'],
                message='Only .mp3 files.'
            ),
        ],
    )
    # genres = models.ManyToManyField(Genre, blank=True)
    related_musics = models.ManyToManyField('self', blank=True, symmetrical=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        unique_together = ['artist', 'name', 'slug']
    
    def __str__(self):
        return self.name
    
    def clean_name(self):
        clean_name = self.name.strip().lower()

        if re.search(r'\s{2,}', clean_name):
            raise ValidationError('Too many spaces in name.')
        
        if not re.match(r'^[a-zA-Z0-9]+(?: [a-zA-Z0-9]+)*$', clean_name):
            raise ValidationError('This name is not correct.')
        
        if Artist.objects.filter(name__iexact=clean_name).exclude(pk=self.pk).exists():
            raise ValidationError('This name already exists.')

    def clean(self):
        self.clean_name()

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = f"{self.artist.slug}-{slugify(self.name)}"

        self.full_clean()
        super().save(*args, **kwargs)

    def get_absolute_url(self):
        return reverse('musics:music-detail', args=[self.slug, self.pk])
    
    def has_image(self):
        if not self.image or os.path.exists(self.image.path) == False:
            return False
        return True
