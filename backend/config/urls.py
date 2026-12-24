from django.contrib import admin
from django.urls import path
from shop.views import create_order
urlpatterns = [path("admin/", admin.site.urls), path("api/orders/", create_order)]
