from django.shortcuts import render, redirect
from .models import Property
from .forms import PropertyForm

def home(request):
    listings = Property.objects.filter(is_active=True)
    return render(request, "properties/home.html", {"listings": listings})

def add_property(request):
    if request.method == "POST":
        form = PropertyForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect("home")
    else:
        form = PropertyForm()
    return render(request, "properties/add.html", {"form": form})
