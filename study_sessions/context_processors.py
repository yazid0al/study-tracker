from .models import Semester


def active_semester(request):
    """Make active semester available in all templates."""
    if request.user.is_authenticated:
        semester = Semester.objects.filter(user=request.user, is_active=True).first()
        return {'active_semester': semester}
    return {'active_semester': None}
