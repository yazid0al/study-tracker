from django.db import models
from django.contrib.auth.models import User


class StudySession(models.Model):
    SESSION_TYPE_CHOICES = [
        ('stopwatch', 'Stopwatch'),
        ('timer', 'Timer'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='study_sessions')
    session_type = models.CharField(max_length=20, choices=SESSION_TYPE_CHOICES)
    duration = models.IntegerField(help_text='Duration in seconds')
    started_at = models.DateTimeField()
    ended_at = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
        # Rename app to avoid conflict with django.contrib.sessions
        db_table = 'study_sessions'
    
    def __str__(self):
        return f"{self.user.username} - {self.session_type} - {self.duration_formatted}"
    
    @property
    def duration_formatted(self):
        hours = self.duration // 3600
        minutes = (self.duration % 3600) // 60
        seconds = self.duration % 60
        if hours > 0:
            return f"{hours}h {minutes}m {seconds}s"
        elif minutes > 0:
            return f"{minutes}m {seconds}s"
        return f"{seconds}s"
