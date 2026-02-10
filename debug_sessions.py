from study_sessions.models import StudySession, Semester
from django.contrib.auth.models import User
import sys
from datetime import datetime

# Find a user with active semester
active_sems = Semester.objects.filter(is_active=True).select_related('user')

print(f"Users with active semesters: {active_sems.count()}")

if active_sems.exists():
    for sem in active_sems:
        user = sem.user
        print(f"User: {user.username} - Active Semester: {sem.name}")
        
        sessions = StudySession.objects.filter(user=user)
        total = sessions.count()
        in_semester = sessions.filter(semester=sem).count()
        
        print(f"Total Sessions: {total}")
        print(f"In Active Semester: {in_semester}")
        
        # Check sessions from last few days
        print("Last 5 sessions details:")
        for s in sessions.order_by('-created_at')[:5]:
             print(f"  ID: {s.id}, Created: {s.created_at.date()}, Semester: {s.semester}, Duration: {s.duration}")
             
else:
    print("No users with active semester.")
    # Check all sessions
    total = StudySession.objects.count()
    print(f"Total system sessions: {total}")
