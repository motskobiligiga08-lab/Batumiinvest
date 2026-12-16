from django import forms
from .models import Property

class PropertyForm(forms.ModelForm):
    class Meta:
        model = Property
        fields = ['title', 'property_type', 'district', 'area', 'rooms', 'floor', 'price', 'description', 'image']
        widgets = {
            'title': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'სათაური'}),
            'district': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'უბანი / ქალაქი'}),
            'area': forms.NumberInput(attrs={'class': 'form-control', 'placeholder': 'ფართი (მ²)'}),
            'rooms': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'ოთახები'}),
            'floor': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'სართული'}),
            'price': forms.NumberInput(attrs={'class': 'form-control', 'placeholder': 'ფასი (თვეში, $)'}),
            'description': forms.Textarea(attrs={'class': 'form-control', 'rows': 4, 'placeholder': 'აღწერა'}),
            'image': forms.URLInput(attrs={'class': 'form-control', 'placeholder': 'ფოტოს ბმული (imgur და ა.შ.)'}),
        }
