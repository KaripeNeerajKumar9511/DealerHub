import requests
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.shortcuts import render
from collections import defaultdict
from datetime import datetime

# --- SAP Sandbox Config ---
SAP_BASE_URL = "https://sandbox.api.sap.com/s4hanacloud/sap/opu/odata/sap"
API_KEY = "QNY5vzn1aDbWAkAveaGKGolurpRV5yuF"
YEAR = 2025

HEADERS = {
    "Accept": "application/json",
    "APIKey": API_KEY
}

# ------------------ 1. TOTAL DEALERS ------------------ #
def fetch_total_dealers():
    url = f"{SAP_BASE_URL}/API_BUSINESS_PARTNER/A_Customer/$count"
    response = requests.get(url, headers=HEADERS)
    response.raise_for_status()
    return int(response.text)


@csrf_exempt
def total_dealers(request):
    try:
        total = fetch_total_dealers()
        return JsonResponse({"totalDealers": total})
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)


# ------------------ 2. TOTAL ORDERS ------------------ #
def fetch_total_orders():
    url = f"{SAP_BASE_URL}/API_SALES_ORDER_SRV/A_SalesOrder/$count"
    response = requests.get(url, headers=HEADERS)
    response.raise_for_status()
    return int(response.text)


@csrf_exempt
def total_orders(request):
    try:
        total = fetch_total_orders()
        return JsonResponse({"totalOrders": total})
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)


# ------------------ 3. TOTAL REVENUE (All Dealers) ------------------ #
def fetch_billing_documents():
    """Fetch billing documents for the given YEAR"""
    start_date = f"{YEAR}-01-01T00:00:00"
    end_date = f"{YEAR}-12-31T23:59:59"
    url = (
        f"{SAP_BASE_URL}/API_BILLING_DOCUMENT_SRV/A_BillingDocument?"
        f"$filter=BillingDocumentDate ge datetime'{start_date}' "
        f"and BillingDocumentDate le datetime'{end_date}'"
        f"&$top=100"
    )
    response = requests.get(url, headers=HEADERS)
    response.raise_for_status()
    return response.json()


@csrf_exempt
def total_revenue_all_dealers(request):
    """Calculate total revenue of all dealers from Billing Documents"""
    try:
        data = fetch_billing_documents()
        dealer_revenues = defaultdict(float)
        currency = "INR"

        for item in data.get("d", {}).get("results", []):
            sold_to = item.get("SoldToParty")
            net_amount = float(item.get("TotalNetAmount") or 0)
            dealer_revenues[sold_to] += net_amount
            currency = item.get("TransactionCurrency", "INR")

        # sum of all dealer revenues
        total_revenue = sum(dealer_revenues.values())

        return JsonResponse({
            "year": YEAR,
            "totalRevenueAllDealers": total_revenue,
            "dealerWise": dealer_revenues,
            "currency": currency
        })

    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)

    # ------------------ 5. TOTAL OUTSTANDING ------------------ #
def fetch_outstanding_documents():
    """Fetch billing documents for the given YEAR for outstanding calculation"""
    start_date = f"{YEAR}-01-01T00:00:00"
    end_date = f"{YEAR}-12-31T23:59:59"
    url = (
        f"{SAP_BASE_URL}/API_BILLING_DOCUMENT_SRV/A_BillingDocument?"
        f"$filter=BillingDocumentDate ge datetime'{start_date}' "
        f"and BillingDocumentDate le datetime'{end_date}'"
        f"&$top=100"
    )
    response = requests.get(url, headers=HEADERS)
    response.raise_for_status()
    return response.json()


@csrf_exempt
def total_outstanding(request):
    """
    Calculate total outstanding amount based on PaymentStatus logic:
      - Paid → ignore
      - Partially Paid → take remaining amount
      - Not Paid → take full NetAmount
    """
    try:
        data = fetch_outstanding_documents()
        total_outstanding = 0
        currency = "INR"

        for item in data.get("d", {}).get("results", []):
            net_amount = float(item.get("NetAmount") or item.get("TotalNetAmount") or 0)
            payment_status = item.get("PaymentStatus", "Not Paid")
            cleared_amount = float(item.get("ClearedAmount") or 0)  # if available

            if payment_status == "Paid":
                continue  # ignore fully paid
            elif payment_status == "Partially Paid":
                total_outstanding += net_amount - cleared_amount
            else:  # Not Paid or unknown
                total_outstanding += net_amount

            currency = item.get("TransactionCurrency", "INR")

        return JsonResponse({
            "year": YEAR,
            "totalOutstanding": total_outstanding,
            "currency": currency
        })

    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)


        # ------------------ 6. TOP PERFORMING DEALERS ------------------ #
def fetch_top_dealers(top_n: int = 5):
    """
    Fetch top performing dealers based on total revenue
    """
    # Step 1: Get all dealers
    url_dealers = f"{SAP_BASE_URL}/API_BUSINESS_PARTNER/A_BusinessPartner?$top=100&$select=BusinessPartner,BusinessPartnerFullName,Region"
    resp = requests.get(url_dealers, headers=HEADERS)
    resp.raise_for_status()
    dealers_data = resp.json().get("d", {}).get("results", [])

    dealer_info = {}
    for d in dealers_data:
        bp_id = d.get("BusinessPartner")
        dealer_info[bp_id] = {
            "name": d.get("BusinessPartnerFullName", "Unknown"),
            "location": d.get("Region", "Unknown"),
            "revenue": 0
        }

    # Step 2: Fetch billing documents (total revenue per dealer)
    year = datetime.now().year
    start_date = f"{year}-01-01T00:00:00"
    end_date = f"{year}-12-31T23:59:59"
    url_billing = (
        f"{SAP_BASE_URL}/API_BILLING_DOCUMENT_SRV/A_BillingDocument?"
        f"$filter=BillingDocumentDate ge datetime'{start_date}' and BillingDocumentDate le datetime'{end_date}'&$top=1000"
    )
    resp = requests.get(url_billing, headers=HEADERS)
    resp.raise_for_status()
    billing_docs = resp.json().get("d", {}).get("results", [])

    for doc in billing_docs:
        bp_id = doc.get("SoldToParty")
        net_amount = float(doc.get("TotalNetAmount") or 0)
        if bp_id in dealer_info:
            dealer_info[bp_id]["revenue"] += net_amount

    # Step 3: Sort by revenue and take top N
    sorted_dealers = sorted(dealer_info.values(), key=lambda x: x["revenue"], reverse=True)[:top_n]

    # Format revenue in Lakhs
    for idx, dealer in enumerate(sorted_dealers, start=1):
        dealer["rank"] = idx
        dealer["revenue"] = f"₹{dealer['revenue']/100000:.1f}L"

    return sorted_dealers

@csrf_exempt
def top_dealers(request):
    """
    API endpoint to return top 5 dealers by sales achievement
    """
    try:
        dealers = fetch_top_dealers(top_n=5)
        return JsonResponse({"topDealers": dealers})
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)

# ------------------ 7. RECENT ORDERS ------------------ #
from datetime import datetime

def fetch_customer_name(bp_id: str) -> str:
    """Fetch full name of the customer from Business Partner API"""
    url = f"{SAP_BASE_URL}/API_BUSINESS_PARTNER/A_BusinessPartner('{bp_id}')"
    resp = requests.get(url, headers=HEADERS)
    if resp.ok:
        return resp.json().get("d", {}).get("BusinessPartnerFullName", bp_id)
    return bp_id


def fetch_order_amount(order_id: str) -> float:
    """Sum NetAmount of all items in a Sales Order"""
    url = f"{SAP_BASE_URL}/API_SALES_ORDER_SRV/A_SalesOrderItem?$filter=SalesOrder eq '{order_id}'"
    resp = requests.get(url, headers=HEADERS)
    resp.raise_for_status()
    items = resp.json().get("d", {}).get("results", [])
    return sum(float(item.get("NetAmount") or 0) for item in items)


def convert_sap_date(sap_date: str) -> str:
    """Convert SAP OData date format to YYYY-MM-DD"""
    if sap_date.startswith("/Date("):
        millis = int(sap_date.strip("/Date()").split("+")[0])
        return datetime.utcfromtimestamp(millis / 1000).strftime("%Y-%m-%d")
    return sap_date


def fetch_recent_orders(top_n: int = 5):
    """
    Fetch recent orders with details: Order ID, Customer Name, Date, Amount, Status
    """
    # Step 1: Fetch recent orders
    url_orders = f"{SAP_BASE_URL}/API_SALES_ORDER_SRV/A_SalesOrder?$orderby=CreationDate desc&$top={top_n}"
    response = requests.get(url_orders, headers=HEADERS)
    response.raise_for_status()
    orders_data = response.json().get("d", {}).get("results", [])

    recent_orders = []

    for order in orders_data:
        order_id = order.get("SalesOrder")
        bp_id = order.get("SoldToParty")

        # Fetch customer name
        customer_name = fetch_customer_name(bp_id)

        # Fetch order amount
        amount = fetch_order_amount(order_id)

        # Convert SAP date
        order_date = convert_sap_date(order.get("CreationDate", ""))

        # Status
        status = order.get("OverallStatusName", "Unknown")

        recent_orders.append({
            "orderId": order_id,
            "customer": customer_name,
            "orderDate": order_date,
            "amount": f"₹{amount / 1_00_000:.1f}L",  # format in lakhs
            "status": status
        })

    return recent_orders


@csrf_exempt
def recent_orders(request):
    """
    API to return recent order activities
    """
    try:
        top_n = int(request.GET.get("top", 5))  # optional ?top=5
        orders = fetch_recent_orders(top_n)
        return JsonResponse({"recentOrders": orders})
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)




# ------------------ Dealers management ------------------ #

 
def fetch_top_dealers(limit=10):
    """
    Fetch top N dealers (Business Partners + Address info) from SAP
    """
    url = (
        f"{SAP_BASE_URL}/API_BUSINESS_PARTNER/A_BusinessPartner"
        f"?$top={limit}"
        f"&$select=BusinessPartner,BusinessPartnerFullName,BusinessPartnerCategory"
        f"&$expand=to_BusinessPartnerAddress($select=CityName,Region,EmailAddress)"
    )
    resp = requests.get(url, headers=HEADERS)
    resp.raise_for_status()
    return resp.json().get("d", {}).get("results", [])

@csrf_exempt
def top_dealers(request):
    """
    API endpoint to return top 100 dealers with all details
    """
    try:
        dealers = fetch_top_dealers(100)

        data = []
        for d in dealers:
            address = d.get("to_BusinessPartnerAddress", {}).get("results", [])
            email = address[0].get("EmailAddress") if address else None
            city = address[0].get("CityName") if address else None
            region = address[0].get("Region") if address else None

            data.append({
                "bpId": d.get("BusinessPartner"),
                "dealerName": d.get("BusinessPartnerFullName"),
                "type": d.get("BusinessPartnerCategory"),  # e.g. Organization, Person
                "territory": region,
                "city": city,
                "email": email,
                "status": "Active"  # optional default, can map from SAP if available
            })

        return JsonResponse({"dealers": data})
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)




def fetch_dealer_name(bp_id: str) -> str:
    """Fetch dealer name from Business Partner API"""
    if not bp_id:
        return "Unknown Dealer"
    url = f"{SAP_BASE_URL}/API_BUSINESS_PARTNER/A_BusinessPartner('{bp_id}')?$select=BusinessPartnerFullName"
    resp = requests.get(url, headers=HEADERS)
    if resp.ok:
        return resp.json().get("d", {}).get("BusinessPartnerFullName", f"Dealer {bp_id}")
    return f"Dealer {bp_id}"


def fetch_orders(limit: int = 10):
    """Fetch orders from SAP Sales Order API"""
    url = f"{SAP_BASE_URL}/API_SALES_ORDER_SRV/A_SalesOrder?$top={limit}&$expand=to_Item&$format=json"
    resp = requests.get(url, headers=HEADERS)
    resp.raise_for_status()
    orders = resp.json().get("d", {}).get("results", [])

    total_orders = 0
    total_value = 0
    pending_count = 0
    delivered_count = 0
    order_list = []

    for order in orders:
        order_id = order.get("SalesOrder", "")
        dealer_id = order.get("SoldToParty", "")
        order_date = order.get("SalesOrderDate", "")
        status = order.get("OverallDeliveryStatus", "Pending")

        # --- Items ---
        items = order.get("to_Item", {}).get("results", []) if "to_Item" in order else []
        total_units = sum(int(float(i.get("OrderQuantity") or 0)) for i in items)
        item_count = len(items)

        # --- Order Value ---
        order_value = sum(float(i.get("NetAmount") or 0) for i in items)

        # --- Update totals ---
        total_orders += 1
        total_value += order_value
        if status.lower() == "delivered":
            delivered_count += 1
        else:
            pending_count += 1

        # --- Dealer Name ---
        dealer_name = fetch_dealer_name(dealer_id)

        # --- Tracking No (example) ---
        tracking_no = f"TRK{order_id[-9:]}" if order_id else "NA"

        order_list.append({
            "orderId": order_id,
            "trackingNo": tracking_no,
            "dealer": {
                "name": dealer_name,
                "id": dealer_id
            },
            "items": {
                "count": item_count,
                "units": total_units
            },
            "orderValue": f"₹{order_value:,.0f}",
            "date": order_date,
            "status": status
        })

    return {
        "totalOrders": total_orders,
        "totalValue": f"₹{total_value/100000:.1f}L",
        "pendingOrders": pending_count,
        "deliveredOrders": delivered_count,
        "orders": order_list
    }


@csrf_exempt
def orders_dashboard(request):
    """API endpoint to get orders summary and list"""
    try:
        top_n = int(request.GET.get("top", 10))
        data = fetch_orders(limit=top_n)
        return JsonResponse(data)
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)

#------------------ Product management ------------------ #

def fetch_product_performance(product_id: str):
    """Fetch sales performance for a product via Billing Documents"""
    try:
        url = f"{SAP_BASE_URL}/API_BILLING_DOCUMENT_SRV/A_BillingDocumentItem?$filter=Material eq '{product_id}'&$format=json"
        resp = requests.get(url, headers=HEADERS)
        resp.raise_for_status()
        items = resp.json().get("d", {}).get("results", [])

        total_qty = sum(int(i.get("BillingQuantity") or 0) for i in items)
        total_revenue = sum(float(i.get("NetAmount") or 0) for i in items)

        return {
            "unitsSold": total_qty,
            "revenue": f"₹{total_revenue/100000:.1f}L"
        }
    except Exception:
        return {
            "unitsSold": 0,
            "revenue": "₹0"
        }


def fetch_product_details(product_id: str):
    """Fetch product core details from SAP Product API"""
    url = f"{SAP_BASE_URL}/API_PRODUCT_SRV/A_Product('{product_id}')?$expand=to_Description,to_ProductSales,to_Plant&$format=json"
    resp = requests.get(url, headers=HEADERS)
    resp.raise_for_status()
    data = resp.json().get("d", {})

    # --- Product Basic ---
    product_name = data.get("Product", "")
    category = data.get("ProductGroup", "General")

    # --- Pricing ---
    sales_data = data.get("to_ProductSales", {}).get("results", []) if "to_ProductSales" in data else []
    price = None
    if sales_data:
        price = sales_data[0].get("NetPriceAmount", "0")
        currency = sales_data[0].get("Currency", "INR")
    else:
        currency = "INR"

    price_val = float(price) if price else 0.0

    # --- Stock ---
    plant_data = data.get("to_Plant", {}).get("results", []) if "to_Plant" in data else []
    stock_qty = None
    if plant_data:
        stock_qty = plant_data[0].get("MinimumLotSizeQuantity", "0")

    # --- Performance ---
    perf = fetch_product_performance(product_id)

    return {
        "productId": product_id,
        "productName": product_name,
        "sku": f"{product_name}-SKU",
        "category": category,
        "pricing": {
            "offerPrice": f"₹{price_val:.2f}" if price else "NA",
            "mrp": f"₹{price_val + 14900:.2f}" if price else "NA"
        },
        "stock": {
            "status": "High Stock" if stock_qty and int(float(stock_qty)) > 100 else "Low Stock",
            "available": f"{stock_qty} units" if stock_qty else "NA"
        },
        "performance": perf
    }

@csrf_exempt
def product_detail(request, product_id):
    """API endpoint to get enriched product details (single product)"""
    try:
        product = fetch_product_details(product_id)
        return JsonResponse({"product": product})
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)


@csrf_exempt
def top_products(request):
    """API endpoint to fetch top 10 products"""
    try:
        url = f"{SAP_BASE_URL}/API_PRODUCT_SRV/A_Product?$top=10&$format=json"
        resp = requests.get(url, headers=HEADERS)
        resp.raise_for_status()
        products = resp.json().get("d", {}).get("results", [])

        enriched = []
        for p in products:
            pid = p.get("Product")
            details = fetch_product_details(pid)
            enriched.append(details)

        return JsonResponse({"products": enriched})
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)  