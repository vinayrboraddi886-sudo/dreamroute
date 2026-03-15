from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Sum, Avg, Count
from .models import User, Destination, Package, Booking, Review
from .serializers import *

# ══════════════════════════════
#  AUTH
# ══════════════════════════════
@api_view(['POST'])
def login(request):
    email    = request.data.get('email', '').lower().strip()
    password = request.data.get('password', '')
    try:
        user = User.objects.get(email=email, password=password)
        return Response({
            'success': True,
            'user': UserSerializer(user).data
        })
    except User.DoesNotExist:
        return Response({'success': False, 'message': 'Invalid email or password'},
                        status=status.HTTP_401_UNAUTHORIZED)

@api_view(['POST'])
def register(request):
    email = request.data.get('email', '').lower().strip()
    if User.objects.filter(email=email).exists():
        return Response({'success': False, 'message': 'Email already registered'},
                        status=status.HTTP_400_BAD_REQUEST)
    user = User.objects.create(
        name     = request.data.get('name'),
        email    = email,
        password = request.data.get('password'),
        role     = 'user'
    )
    return Response({'success': True, 'user': UserSerializer(user).data},
                    status=status.HTTP_201_CREATED)


# ══════════════════════════════
#  DESTINATIONS
# ══════════════════════════════
@api_view(['GET'])
def destinations(request):
    region = request.GET.get('region')
    qs = Destination.objects.filter(is_active=True)
    if region and region != 'all':
        qs = qs.filter(region=region)
    return Response(DestinationSerializer(qs, many=True).data)


# ══════════════════════════════
#  PACKAGES
# ══════════════════════════════
@api_view(['GET'])
def packages(request):
    dest_id = request.GET.get('destination')
    qs = Package.objects.filter(is_active=True).select_related('destination')
    if dest_id:
        qs = qs.filter(destination_id=dest_id)
    return Response(PackageSerializer(qs, many=True).data)


# ══════════════════════════════
#  BOOKINGS
# ══════════════════════════════
@api_view(['GET', 'POST'])
def bookings(request):
    if request.method == 'POST':
        data = request.data.copy()
        serializer = BookingSerializer(data=data)
        if serializer.is_valid():
            booking = serializer.save()
            return Response({
                'success': True,
                'booking_id': booking.id,
                'total_usd': float(booking.total_usd),
                'total_inr': float(booking.total_inr)
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    # GET — filter by user email
    email = request.GET.get('email')
    qs = Booking.objects.all()
    if email:
        qs = qs.filter(user_email=email)
    return Response(BookingSerializer(qs, many=True).data)

@api_view(['PATCH'])
def booking_status(request, booking_id):
    try:
        booking = Booking.objects.get(id=booking_id)
        booking.status = request.data.get('status', booking.status)
        booking.save()
        return Response({'success': True, 'status': booking.status})
    except Booking.DoesNotExist:
        return Response({'error': 'Not found'}, status=404)


# ══════════════════════════════
#  REVIEWS
# ══════════════════════════════
@api_view(['GET', 'POST'])
def reviews(request):
    if request.method == 'POST':
        serializer = ReviewSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({'success': True}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    # GET — only approved reviews for public
    qs = Review.objects.filter(approved=True)
    return Response(ReviewSerializer(qs, many=True).data)

@api_view(['PATCH'])
def review_approve(request, review_id):
    try:
        review = Review.objects.get(id=review_id)
        review.approved = not review.approved
        review.save()
        return Response({'success': True, 'approved': review.approved})
    except Review.DoesNotExist:
        return Response({'error': 'Not found'}, status=404)


# ══════════════════════════════
#  ADMIN DASHBOARD STATS
# ══════════════════════════════
@api_view(['GET'])
def admin_stats(request):
    total_bookings  = Booking.objects.count()
    total_revenue   = Booking.objects.filter(status='confirmed').aggregate(s=Sum('total_usd'))['s'] or 0
    total_inr       = float(total_revenue) * 91
    avg_rating      = Review.objects.filter(approved=True).aggregate(a=Avg('rating'))['a'] or 0
    total_users     = User.objects.filter(role='user').count()
    pending         = Booking.objects.filter(status='pending').count()

    return Response({
        'total_bookings':  total_bookings,
        'total_revenue_usd': float(total_revenue),
        'total_revenue_inr': total_inr,
        'avg_rating':      round(avg_rating, 1),
        'total_users':     total_users,
        'pending_bookings': pending,
    })