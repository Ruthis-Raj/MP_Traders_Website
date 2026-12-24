from rest_framework import serializers
from rest_framework.decorators import api_view, authentication_classes, throttle_classes
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from .models import Order

class OrderSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = ["name", "phone", "quantity", "place"]

class OrderThrottle(AnonRateThrottle):
    rate = "10/hour"

@api_view(["POST"])
@authentication_classes([])
@throttle_classes([OrderThrottle])
def create_order(request):
    s = OrderSerializer(data=request.data)
    s.is_valid(raise_exception=True)
    s.save()
    return Response({"ok": True}, status=201)
