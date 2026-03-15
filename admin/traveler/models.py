from django.db import models

class User(models.Model):
    ROLE_CHOICES = [('user', 'User'), ('admin', 'Admin')]

    name      = models.CharField(max_length=100)
    email     = models.EmailField(unique=True)
    password  = models.CharField(max_length=255)  # use hashing in production
    role      = models.CharField(max_length=10, choices=ROLE_CHOICES, default='user')
    phone     = models.CharField(max_length=20, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.email})"

    class Meta:
        db_table = 'wl_users'


class Destination(models.Model):
    REGION_CHOICES = [('india','India'),('europe','Europe'),('asia','Asia'),('middleeast','Middle East')]

    name       = models.CharField(max_length=100)
    country    = models.CharField(max_length=100)
    flag       = models.CharField(max_length=10)
    region     = models.CharField(max_length=20, choices=REGION_CHOICES)
    tagline    = models.TextField()
    price_usd  = models.DecimalField(max_digits=10, decimal_places=2)
    image_url  = models.URLField()
    is_active  = models.BooleanField(default=True)

    @property
    def price_inr(self):
        return float(self.price_usd) * 91

    def __str__(self):
        return f"{self.flag} {self.name}"

    class Meta:
        db_table = 'wl_destinations'


class Package(models.Model):
    destination  = models.ForeignKey(Destination, on_delete=models.CASCADE, related_name='packages')
    name         = models.CharField(max_length=200)
    badge        = models.CharField(max_length=50)
    days         = models.IntegerField()
    price_usd    = models.DecimalField(max_digits=10, decimal_places=2)
    description  = models.TextField()
    activities   = models.JSONField(default=list)
    includes     = models.TextField()
    image_url    = models.URLField()
    is_active    = models.BooleanField(default=True)

    @property
    def price_inr(self):
        return float(self.price_usd) * 91

    def __str__(self):
        return self.name

    class Meta:
        db_table = 'wl_packages'


class Booking(models.Model):
    STATUS_CHOICES = [
        ('pending','Pending'),
        ('confirmed','Confirmed'),
        ('cancelled','Cancelled')
    ]

    user_email    = models.EmailField()
    user_name     = models.CharField(max_length=100)
    destination   = models.CharField(max_length=100)
    package_name  = models.CharField(max_length=200, blank=True)
    travel_date   = models.DateField()
    travelers     = models.IntegerField(default=1)
    total_usd     = models.DecimalField(max_digits=10, decimal_places=2)
    total_inr     = models.DecimalField(max_digits=14, decimal_places=2)
    status        = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    notes         = models.TextField(blank=True)
    created_at    = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        # Auto-calculate INR when saving
        self.total_inr = float(self.total_usd) * 91
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.user_name} → {self.destination} ({self.travel_date})"

    class Meta:
        db_table = 'wl_bookings'
        ordering = ['-created_at']


class Review(models.Model):
    user_name   = models.CharField(max_length=100)
    user_email  = models.EmailField(blank=True)
    destination = models.CharField(max_length=100)
    rating      = models.IntegerField(default=5)
    review_text = models.TextField()
    approved    = models.BooleanField(default=False)
    created_at  = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user_name} — {self.destination} ({self.rating}★)"

    class Meta:
        db_table = 'wl_reviews'
        ordering = ['-created_at']