from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.views.decorators.http import require_POST
from django.utils import timezone
from datetime import datetime, timedelta
from django.db.models import Sum
from django.db.models.functions import TruncDate
import json

from .models import StudySession, Material


@login_required
def home_view(request):
    sessions = StudySession.objects.filter(user=request.user).select_related('material')[:10]
    total_time = StudySession.objects.filter(user=request.user).aggregate(
        total=Sum('duration')
    )['total'] or 0
    
    # Format total time
    hours = total_time // 3600
    minutes = (total_time % 3600) // 60
    
    context = {
        'sessions': sessions,
        'total_time': f"{hours}h {minutes}m",
        'session_count': StudySession.objects.filter(user=request.user).count(),
    }
    return render(request, 'sessions/home.html', context)


@login_required
def new_session_view(request):
    session_type = request.GET.get('type', 'stopwatch')
    materials = Material.objects.filter(user=request.user)
    return render(request, 'sessions/session.html', {
        'session_type': session_type,
        'materials': materials,
    })


@login_required
@require_POST
def save_session_view(request):
    try:
        data = json.loads(request.body)
        session_type = data.get('session_type')
        duration = int(data.get('duration', 0))
        started_at = datetime.fromisoformat(data.get('started_at').replace('Z', '+00:00'))
        ended_at = datetime.fromisoformat(data.get('ended_at').replace('Z', '+00:00'))
        material_id = data.get('material_id')
        
        # Get material if provided
        material = None
        if material_id:
            material = Material.objects.filter(id=material_id, user=request.user).first()
        
        session = StudySession.objects.create(
            user=request.user,
            session_type=session_type,
            duration=duration,
            started_at=started_at,
            ended_at=ended_at,
            material=material,
        )
        
        return JsonResponse({
            'success': True,
            'session_id': session.id,
            'message': 'Session saved successfully!'
        })
    except Exception as e:
        return JsonResponse({
            'success': False,
            'error': str(e)
        }, status=400)


@login_required
def analytics_view(request):
    return render(request, 'sessions/analytics.html')


@login_required
def analytics_data_view(request):
    period = request.GET.get('period', 'week')
    
    today = timezone.now().date()
    
    if period == 'week':
        start_date = today - timedelta(days=6)
    elif period == 'month':
        start_date = today - timedelta(days=29)
    else:
        # Custom date range
        start_str = request.GET.get('start')
        end_str = request.GET.get('end')
        if start_str and end_str:
            start_date = datetime.strptime(start_str, '%Y-%m-%d').date()
            today = datetime.strptime(end_str, '%Y-%m-%d').date()
        else:
            start_date = today - timedelta(days=6)
    
    # Get sessions in date range
    sessions = StudySession.objects.filter(
        user=request.user,
        created_at__date__gte=start_date,
        created_at__date__lte=today
    )
    
    # Daily data
    daily_data = sessions.annotate(
        date=TruncDate('created_at')
    ).values('date').annotate(
        total_duration=Sum('duration')
    ).order_by('date')
    
    # Build date range with zeros for missing days
    date_range = []
    current = start_date
    while current <= today:
        date_range.append(current)
        current += timedelta(days=1)
    
    daily_dict = {item['date']: item['total_duration'] for item in daily_data}
    
    labels = [d.strftime('%b %d') for d in date_range]
    data = [daily_dict.get(d, 0) / 60 for d in date_range]  # Convert to minutes
    
    # Summary stats
    total_seconds = sessions.aggregate(total=Sum('duration'))['total'] or 0
    total_hours = total_seconds / 3600
    session_count = sessions.count()
    avg_session = (total_seconds / session_count / 60) if session_count > 0 else 0
    
    # Session type breakdown
    stopwatch_time = sessions.filter(session_type='stopwatch').aggregate(
        total=Sum('duration')
    )['total'] or 0
    timer_time = sessions.filter(session_type='timer').aggregate(
        total=Sum('duration')
    )['total'] or 0
    
    return JsonResponse({
        'labels': labels,
        'data': data,
        'summary': {
            'total_hours': round(total_hours, 1),
            'session_count': session_count,
            'avg_session_minutes': round(avg_session, 1),
        },
        'breakdown': {
            'stopwatch': round(stopwatch_time / 60, 1),
            'timer': round(timer_time / 60, 1),
        }
    })


# ========================================
# MATERIALS VIEWS
# ========================================

@login_required
def materials_list_view(request):
    materials = Material.objects.filter(user=request.user)
    return render(request, 'sessions/materials.html', {'materials': materials})


@login_required
@require_POST
def material_create_view(request):
    name = request.POST.get('name', '').strip()
    color = request.POST.get('color', '#6366f1')
    
    if name:
        # Check if material with same name exists
        if not Material.objects.filter(user=request.user, name=name).exists():
            Material.objects.create(user=request.user, name=name, color=color)
    
    return redirect('study_sessions:materials')


@login_required
@require_POST
def material_delete_view(request, material_id):
    material = get_object_or_404(Material, id=material_id, user=request.user)
    material.delete()
    return redirect('study_sessions:materials')

