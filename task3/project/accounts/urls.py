from django.urls import path
from .views import create_product, get_products, update_product, delete_product

urlpatterns = [
    path('products/', get_products),
    path('products/create/', create_product),
    path('products/update/<int:id>/', update_product),
    path('products/delete/<int:id>/', delete_product),
]