from django.urls import path
from . import views

urlpatterns = [
    # Individual APIs
    path("total-dealers/", views.total_dealers, name="total_dealers"),
    path("total-orders/", views.total_orders, name="total_orders"),
    path("total-revenue-all-dealers/", views.total_revenue_all_dealers, name="total_revenue_all_dealers"),
    path("total-outstanding/", views.total_outstanding, name="total_outstanding"),
    path("top-dealers/", views.top_dealers, name="top_dealers"),
    path("recent-orders/", views.recent_orders, name="recent_orders"),
    # path("dealers/", views.dealers_list, name="dealers-list"),
    # path("dealers/add/", views.add_update_dealer, name="dealer-add-update"),

    # ----- Orders -----
    path("orders/", views.orders_dashboard, name="orders-dashboard"),
    # ----- Products -----
    path("products/<str:product_id>/details/", views.product_detail, name="product-detail"),
    path("products/top/", views.top_products, name="top-products"),



    # Optional: if you want a combined summary endpoint later
    # path("dashboard-summary/", views.dashboard_summary, name="dashboard_summary"),

    # Template page (frontend)
]
