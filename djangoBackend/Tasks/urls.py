from django.urls import path
from .views import *

urlpatterns = [
    path('', list_or_create_tasks , name='tasks_list_create'),
    path('<int:pk>/', retrieve_update_or_delete_task, name='task_detail'),
]
