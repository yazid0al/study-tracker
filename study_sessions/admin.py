from django.contrib import admin
from .models import StudySession


@admin.register(StudySession)
class StudySessionAdmin(admin.ModelAdmin):
    list_display = ['user', 'session_type', 'duration_formatted', 'started_at', 'ended_at', 'created_at']
    list_filter = ['session_type', 'created_at', 'user']
    search_fields = ['user__username']
    ordering = ['-created_at']
    readonly_fields = ['created_at']
    
    def duration_formatted(self, obj):
        return obj.duration_formatted
    duration_formatted.short_description = 'Duration'
