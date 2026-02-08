from django.db import models
from django.contrib.auth.models import User


class Material(models.Model):
    """Study material/subject that users can register and associate with sessions."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='materials')
    name = models.CharField(max_length=100)
    color = models.CharField(max_length=7, default='#6366f1', help_text='Hex color code')
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['name']
        unique_together = ['user', 'name']
    
    def __str__(self):
        return self.name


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
    material = models.ForeignKey(
        Material, 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True, 
        related_name='sessions'
    )
    
    class Meta:
        ordering = ['-created_at']
        # Rename app to avoid conflict with django.contrib.sessions
        db_table = 'study_sessions'
    
    def __str__(self):
        material_str = f" - {self.material.name}" if self.material else ""
        return f"{self.user.username} - {self.session_type}{material_str} - {self.duration_formatted}"
    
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
