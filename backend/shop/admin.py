from django.contrib import admin
from .models import Order

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("name", "phone", "quantity", "place", "created_at", "done")
    list_editable = ("done",)
    list_filter = ("done",)
    search_fields = ("name", "phone", "place")
