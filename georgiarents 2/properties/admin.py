from django.contrib import admin
from .models import Property


@admin.register(Property)
class PropertyAdmin(admin.ModelAdmin):
    list_display = ("title", "district", "property_type", "price", "is_active", "created_at")
    list_filter = ("property_type", "is_active", "district")
    search_fields = ("title", "district", "description")
    list_editable = ("is_active", "price")
