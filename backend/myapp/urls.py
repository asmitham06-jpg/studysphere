from django.urls import path
from .views import home, register, login, tasks

urlpatterns = [
    path("", home),
    path("register/", register),
    path("login/", login),
    path("tasks/", tasks),
]