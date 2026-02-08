from django.urls import path
from . import views

app_name = 'study_sessions'

urlpatterns = [
    path('', views.home_view, name='home'),
    path('session/new/', views.new_session_view, name='new_session'),
    path('session/save/', views.save_session_view, name='save_session'),
    path('analytics/', views.analytics_view, name='analytics'),
    path('api/analytics-data/', views.analytics_data_view, name='analytics_data'),
    # Materials
    path('materials/', views.materials_list_view, name='materials'),
    path('materials/create/', views.material_create_view, name='material_create'),
    path('materials/<int:material_id>/delete/', views.material_delete_view, name='material_delete'),
]

