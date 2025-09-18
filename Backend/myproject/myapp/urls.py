from django.urls import path
from .views import (
    RegisterUserView,
    UserListView,
    ProductListCreateView,
    ProductDetailView,
    SalesListCreateView,
    SalesDetailView
)

urlpatterns = [
    # -------- USERS --------
    path('api/users/', UserListView.as_view(), name='user-list'),
    path('api/register/', RegisterUserView.as_view(), name='user-register'),

    # -------- PRODUCTS --------
    path('api/products/', ProductListCreateView.as_view(), name='product-list'),
    path('api/products/<int:pk>/', ProductDetailView.as_view(), name='product-detail'),

    # -------- SALES --------
    path('api/sales/', SalesListCreateView.as_view(), name='sales-list'),
    path('api/sales/<int:pk>/', SalesDetailView.as_view(), name='sales-detail'),
]


