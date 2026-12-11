from rest_framework import serializers
from .models import Book


class BookSerializer(serializers.ModelSerializer):
    class Meta:
        model = Book
        fields = [
            'id',
            'title',
            'author',
            'genre',
            'status',
            'media_type',
            'date_started',
            'date_ended',
            'rating',
            'notes',
            'cover_photo',
        ]
