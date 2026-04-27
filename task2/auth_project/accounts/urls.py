from django.urls import path
from .views import signup, login, dashboard, admin_only

urlpatterns = [
    path('signup/', signup),
    path('login/', login),
    path('dashboard/', dashboard),
    path('admin/', admin_only),
]