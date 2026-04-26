import re

from django.utils.text import slugify


def slugify_email(email):
        cleaned = re.sub(r'[^a-z0-9-]', '-', email)
        return slugify(cleaned)
