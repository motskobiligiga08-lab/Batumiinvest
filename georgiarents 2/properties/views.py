from django.shortcuts import render
from .models import Property


def home(request):
    listings = Property.objects.filter(is_active=True)
    return render(request, "properties/home.html", {"listings": listings})
