from django.core.validators import MinValueValidator, RegexValidator
from django.db import models

class Order(models.Model):
    name = models.CharField("பெயர்", max_length=100)
    phone = models.CharField("தொலைபேசி", max_length=15, validators=[RegexValidator(r"^\+?\d{10,13}$", "சரியான எண்ணை உள்ளிடவும்")])
    quantity = models.PositiveIntegerField("தேங்காய் எண்ணிக்கை", validators=[MinValueValidator(1)])
    place = models.CharField("ஊர்", max_length=150)
    created_at = models.DateTimeField(auto_now_add=True)
    done = models.BooleanField("முடிந்தது", default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} - {self.quantity}"
