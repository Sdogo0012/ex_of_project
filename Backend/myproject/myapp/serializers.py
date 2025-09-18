from rest_framework import serializers
from .models import User, Product, Sale

# -----------------------------
# User Serializers
# -----------------------------
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role']

class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password', 'role']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email'),
            password=validated_data['password'],
            role=validated_data.get('role', 'customer')
        )
        return user

# -----------------------------
# Product Serializer
# -----------------------------
class ProductSerializer(serializers.ModelSerializer):
    status = serializers.ReadOnlyField()  # Automatically shows In Stock / Low Stock / Out of Stock

    class Meta:
        model = Product
        fields = '__all__'

# -----------------------------
# Sales Serializer
# -----------------------------
class SalesSerializer(serializers.ModelSerializer):
    class Meta:
        model = Sale
        fields = '__all__'

    # Automatically update product stock and sold when a sale is created
    def create(self, validated_data):
        sale = super().create(validated_data)
        product = sale.product
        product.stock -= sale.quantity
        product.sold += sale.quantity
        product.save()
        return sale



