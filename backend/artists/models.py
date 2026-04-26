import os
import re

from django.db import models
from django.urls import reverse
from django.core.validators import FileExtensionValidator
from django.core.exceptions import ValidationError
from django.utils.text import slugify

from utils.paths import get_artist_image_path


class Artist(models.Model):
    name = models.CharField(
        max_length=200,
        unique=True,
        error_messages={
            'unique': 'This name already exists.',
        },
    )
    slug = models.SlugField(
        max_length=200,
        unique=True,
        error_messages={
            'unique': 'This slug already exists.',
        },
    )
    image = models.ImageField(
        blank=True,
        null=True,
        upload_to=get_artist_image_path,
        validators=[
            FileExtensionValidator(
                allowed_extensions=['png', 'jpg', 'jpeg'],
                message='Only .png/.jpg/.jpeg files.',
            ),
        ],
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
    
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
            self.slug = slugify(self.name)

        self.full_clean()
        super().save(*args, **kwargs)

    def get_absolute_url(self):
        return reverse('artists:artist-retrieve', args=[self.slug])
    
    def get_music_list_url(self):
        return reverse('artists:artist-music-list', args=[self.slug])

    def get_music_list(self):
        return self.musics.all()
    
    def get_musics_count(self):
        return self.musics.count()
    
    def has_image(self):
        if not self.image or os.path.exists(self.image.path) == False:
            return False
        return True
