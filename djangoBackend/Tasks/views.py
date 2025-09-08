from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from rest_framework.decorators import permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication
from .models import Task
from Users.models import CustomUser
import json

# Create your views here.
def get_authenticated(request):

    auth = JWTAuthentication()
    header = auth.get_header(request)

    if header is None:
        return None
    try:
        raw_token = auth.get_raw_token(header)
        if raw_token is None:
            return None
        validated_token = auth.get_validated_token(raw_token)
        return auth.get_user(validated_token)
    except Exception:
        return None


@csrf_exempt
def list_or_create_tasks(request):
    user = get_authenticated(request)
    print(user.email)
    if user is None:
        return JsonResponse({'error': 'Unauthorized'}, status = 401)
    
    if request.method == 'GET':
        tasks = Task.objects.filter(user=user)
        return JsonResponse({
        'user': {
            'id': user.id,
            'name': user.name,
            'email': user.email
        },
        'tasks': list(tasks.values())
    }, safe=False)
    
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
        except:
            return JsonResponse({'error':'Invalid JSON'}, status = 400)
        
        title = data.get('title')
        description = data.get('description', '')

        if not title:
            return JsonResponse({'error': 'Title is required'}, status = 400)
        
        task = Task.objects.create(user=user, title=title, description=description)
        return JsonResponse({'message': 'Task created', 'task': {'id': task.id, 'title': task.title, 'description':task.description}})
    
    return JsonResponse({'error': 'Invalid request method'}, status=405)

@csrf_exempt
def retrieve_update_or_delete_task(request, pk):
    user = get_authenticated(request)
    if user is None:
        return JsonResponse({'error':"Unauthorized"}, status=401)
    
    try:
        task = Task.objects.get(id=pk, user = user)
        print(task)
    except:
        return JsonResponse({'error': 'Taask not found'}, status = 404)
    
    if request.method == 'GET':
        return JsonResponse({
            'id': task.id,
            'title': task.title,
            'description': task.description  
        })
    
    if request.method == 'PUT':
        try:
            data = json.loads(request.body)
        except:
            return JsonResponse({
                'error': 'Invalid json'
            }, status= 400) 
        
        task.title = data.get('title', task.title)
        task.description = data.get('description', task.description)
        task.save()
        return JsonResponse({'message':'Task updated'})
    
    if request.method == 'DELETE':
        task.delete()
        return JsonResponse({"message": "Task deleted"})
    
    return JsonResponse({'error':' Invalid request method'}, status = 405)