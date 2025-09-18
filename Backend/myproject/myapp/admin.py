from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, Product, Sale

# ------------------ CUSTOM USER ADMIN ------------------
class UserAdmin(BaseUserAdmin):
    list_display = ('username', 'email', 'role', 'is_staff', 'is_active')
    list_filter = ('role', 'is_staff', 'is_active')
    fieldsets = (
        (None, {'fields': ('username', 'password')}),
        ('Personal info', {'fields': ('first_name', 'last_name', 'email')}),
        ('Permissions', {'fields': ('role', 'is_staff', 'is_active', 'is_superuser', 'groups', 'user_permissions')}),
    )
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('username', 'email', 'role', 'password1', 'password2', 'is_staff', 'is_active')}
        ),
    )
    search_fields = ('username', 'email')
    ordering = ('username',)
    filter_horizontal = ('groups', 'user_permissions',)

admin.site.register(User, UserAdmin)

# ------------------ PRODUCT ADMIN ------------------
# Custom filter for Product status
class StockStatusFilter(admin.SimpleListFilter):
    title = 'Stock Status'
    parameter_name = 'status'

    def lookups(self, request, model_admin):
        return (
            ('in_stock', 'In Stock'),
            ('low_stock', 'Low Stock'),
            ('out_of_stock', 'Out of Stock'),
        )

    def queryset(self, request, queryset):
        if self.value() == 'in_stock':
            return queryset.filter(stock__gte=5)
        if self.value() == 'low_stock':
            return queryset.filter(stock__gt=0, stock__lt=5)
        if self.value() == 'out_of_stock':
            return queryset.filter(stock=0)

class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'price', 'stock', 'sold', 'status')
    list_filter = (StockStatusFilter,)  # custom filter
    search_fields = ('name',)
    ordering = ('name',)

admin.site.register(Product, ProductAdmin)

# ------------------ SALE ADMIN ------------------
class SaleAdmin(admin.ModelAdmin):
    list_display = ('product', 'quantity', 'total_price', 'sold_by', 'date')
    list_filter = ('date', 'sold_by', 'product')
    search_fields = ('product__name', 'sold_by__username')
    ordering = ('-date',)

admin.site.register(Sale, SaleAdmin)

