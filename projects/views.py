from rest_framework import viewsets, permissions
from .models import MiniProject
from .serializers import MiniProjectSerializer
from rest_framework.permissions import IsAuthenticated

class MiniProjectViewSet(viewsets.ModelViewSet):
    queryset = MiniProject.objects.all()
    serializer_class = MiniProjectSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_staff:  # Trainer
            return MiniProject.objects.all()
        else:  # Trainee
            return MiniProject.objects.filter(assigned_to=user)

from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import viewsets, filters

class MiniProjectViewSet(viewsets.ModelViewSet):
    ...
    filter_backends = [filters.SearchFilter, DjangoFilterBackend]
    filterset_fields = ['status', 'priority', 'due_date']
