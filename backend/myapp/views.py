from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Student
from .serializers import StudentSerializer


@api_view(["GET"])
def home(request):
    return Response({
        "message": "Welcome to StudySphere Backend!"
    })


@api_view(["POST"])
def register(request):
    serializer = StudentSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response({
            "message": "Registration Successful!"
        })

    return Response(serializer.errors)


@api_view(["POST"])
def login(request):
    email = request.data.get("email")
    password = request.data.get("password")

    try:
        student = Student.objects.get(
            email=email,
            password=password
        )

        return Response({
            "message": "Login Successful!",
            "name": student.name
        })

    except Student.DoesNotExist:
        return Response({
            "message": "Invalid Email or Password"
        }, status=400)