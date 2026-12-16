from django.contrib import admin
from django.urls import path
from properties import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.home, name='home'),
    path('add/', views.add_property, name='add_property'),
]
