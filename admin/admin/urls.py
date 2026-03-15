from django.urls import path
from . import views

urlpatterns = [
    # Auth
    path('login/',    views.login,    name='login'),
    path('register/', views.register, name='register'),

    # Data
    path('destinations/', views.destinations, name='destinations'),
    path('packages/',     views.packages,     name='packages'),

    # Bookings
    path('bookings/',                    views.bookings,       name='bookings'),
    path('bookings/<int:booking_id>/',   views.booking_status, name='booking-status'),

    # Reviews
    path('reviews/',                   views.reviews,        name='reviews'),
    path('reviews/<int:review_id>/',   views.review_approve, name='review-approve'),

    # Admin
    path('admin-stats/', views.admin_stats, name='admin-stats'),
]


