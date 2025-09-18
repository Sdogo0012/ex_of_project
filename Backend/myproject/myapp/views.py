from rest_framework import generics
from .models import User, Product, Sale
from .serializers import UserSerializer, RegisterSerializer, ProductSerializer, SalesSerializer

# -------- USERS --------
class RegisterUserView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer

class UserListView(generics.ListAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer

# -------- PRODUCTS --------
class ProductListCreateView(generics.ListCreateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

class ProductDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

# -------- SALES --------
class SalesListCreateView(generics.ListCreateAPIView):
    queryset = Sale.objects.all()          # ✅ Badilisha hapa
    serializer_class = SalesSerializer

class SalesDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Sale.objects.all()          # ✅ Badilisha hapa
    serializer_class = SalesSerializer
