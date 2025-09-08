from django.shortcuts import render
from .models import CustomUser
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.hashers import make_password, check_password
from rest_framework_simplejwt.tokens import RefreshToken
import json
from django.http import JsonResponse


# Create your views here.
@csrf_exempt
def register_user(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
        except:
            return JsonResponse({'error': 'Invalid json'}, status = 400)
        
        name = data.get('name')
        email = data.get('email')
        password = data.get('password')
        confirm_password = data.get('confirm_password')

        if not all([name,email,password, confirm_password]):
            return JsonResponse({"error": "All fields are required"}, status= 400)
        
        if( password != confirm_password):
            return JsonResponse({'error': 'Passwords do not match'}, status=400)
        
        if (CustomUser.objects.filter(email = email).exists()):
            return JsonResponse({'error':'Email already exists' }, status=400)
        
        CustomUser.objects.create(
            name = name,
            email =email,
            password = make_password(password)
        )
        print(CustomUser.objects.all())

        return JsonResponse({'message': 'User registered successfully'})
    
    return JsonResponse({'error':'Invalid request method'}, status=405)

@csrf_exempt
def login_user(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
        except:
            return JsonResponse({'error':'Invalid Json'}, status=400)
        
        email = data.get('email')
        password = data.get('password')

        try:
            user = CustomUser.objects.get(email = email)
        
        except CustomUser.DoesNotExist:
            return JsonResponse({'error': 'Invalid credentials'}, status=400)
        
        if not check_password(password, user.password):
            return JsonResponse({'error':'Invalid credentials'}, status=400)
        
        refresh = RefreshToken.for_user(user)
        return JsonResponse({'refresh':str(refresh),
                             'access': str(refresh.access_token)})

    return JsonResponse({'error':'Invalid request method'}, status=405)
