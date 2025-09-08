from django.contrib import admin
from .models import Task

@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'user', 'created_at', 'description')
    search_fields = ('title', 'description', 'user__email')
    list_filter = ('created_at',)
