from django.urls import path
from .views import *
from rest_framework_simplejwt.views import TokenObtainPairView

urlpatterns = [
    path('userprofile/', UserProfileViewSet.as_view({'get': 'list', 'post': 'create'}), name='userprofile'),
    path('user/', UserViewSet.as_view({'get': 'list', 'post': 'create'}), name='user'),
    path('weightentry/', WieghtEntryViewSet.as_view({'get': 'list', 'post': 'create'}), name='weight'),
    path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
]
