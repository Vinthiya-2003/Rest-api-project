
from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('projects.urls')),  # Projects API routes
    path('api/auth/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),  # Get tokens
    path('api/auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),  # Refresh tokens
]
