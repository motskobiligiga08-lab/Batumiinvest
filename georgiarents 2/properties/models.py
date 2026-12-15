from django.db import models


class Property(models.Model):
    PROPERTY_TYPES = [
        ("apartment", "ბინა / აპარტამენტი"),
        ("house", "ვილა / სახლი"),
        ("commercial", "კომერციული"),
    ]

    title = models.CharField("სათაური", max_length=200)
    property_type = models.CharField("ტიპი", max_length=20, choices=PROPERTY_TYPES, default="apartment")
    district = models.CharField("უბანი / ქალაქი", max_length=100)
    area = models.PositiveIntegerField("ფართი (მ²)")
    rooms = models.CharField("ოთახები", max_length=50)
    floor = models.CharField("სართული", max_length=50, blank=True)
    price = models.PositiveIntegerField("ფასი (თვეში, $)")
    description = models.TextField("აღწერა", blank=True)
    image = models.URLField("ფოტოს ბმული", blank=True, help_text="Unsplash ან სხვა სურათის ბმული")
    is_active = models.BooleanField("აქტიური", default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "განცხადება"
        verbose_name_plural = "განცხადებები"
        ordering = ["-created_at"]

    def __str__(self):
        return self.title

    @property
    def price_label(self):
        return f"{self.price:,}$ / თვე".replace(",", " ")
