import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  ShoppingCart, 
  DollarSign, 
  Package, 
  CreditCard,
  TrendingUp, 
  TrendingDown,
  Plus,
  Eye
} from "lucide-react";
import { mockDealers, mockOrders, mockInvoices, mockProducts } from "@/data/mockData";

export const DealerDashboard = () => {
  // Get current dealer data (mock - first dealer)
  const currentDealer = mockDealers[0];
  const dealerOrders = mockOrders.filter(order => order.dealerId === currentDealer.id);
  const dealerInvoices = mockInvoices.filter(invoice => invoice.dealerId === currentDealer.id);

  // Calculate metrics
  const totalOrders = dealerOrders.length;
  const totalRevenue = dealerOrders.reduce((sum, order) => sum + order.totalAmount, 0);
  const outstandingAmount = currentDealer.currentOutstanding;
  const creditUtilization = (outstandingAmount / currentDealer.creditLimit) * 100;
  const salesProgress = (currentDealer.salesAchieved / currentDealer.salesTarget) * 100;

  const recentOrders = dealerOrders.slice(0, 4);
  const featuredProducts = mockProducts.filter(p => p.isPromotional).slice(0, 4);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Welcome, {currentDealer.contactPerson}</h1>
          <p className="text-muted-foreground">{currentDealer.name} • {currentDealer.territory}</p>
        </div>
        <Button className="bg-gradient-primary">
          <Plus className="h-4 w-4 mr-2" />
          Place Order
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
            <p className="text-xs text-success flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              2 this month
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sales Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(totalRevenue / 100000).toFixed(1)}L</div>
            <p className="text-xs text-success flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +15% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding</CardTitle>
            <CreditCard className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(outstandingAmount / 100000).toFixed(1)}L</div>
            <p className="text-xs text-muted-foreground">
              {creditUtilization.toFixed(1)}% of credit limit
            </p>
            <Progress value={creditUtilization} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sales Target</CardTitle>
            <Package className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{salesProgress.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              ₹{(currentDealer.salesAchieved / 100000).toFixed(1)}L / ₹{(currentDealer.salesTarget / 100000).toFixed(1)}L
            </p>
            <Progress value={salesProgress} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Recent Orders
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                View All
              </Button>
            </CardTitle>
            <CardDescription>Your latest order activities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <div>
                  <p className="font-medium">{order.id}</p>
                  <p className="text-sm text-muted-foreground">{order.items[0]?.productName}</p>
                  <p className="text-xs text-muted-foreground">{order.orderDate}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">₹{(order.totalAmount / 100000).toFixed(1)}L</p>
                  <Badge 
                    variant={
                      order.status === 'Delivered' ? 'default' : 
                      order.status === 'Shipped' ? 'secondary' : 'outline'
                    }
                  >
                    {order.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Featured Products */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Featured Products
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                View Catalog
              </Button>
            </CardTitle>
            <CardDescription>Special offers and new arrivals</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {featuredProducts.map((product) => (
              <div key={product.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{product.name}</p>
                    {product.isPromotional && (
                      <Badge variant="destructive" className="text-xs">PROMO</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{product.category}</p>
                  <p className="text-xs text-muted-foreground">Stock: {product.stock}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">₹{product.dealerPrice.toLocaleString()}</p>
                  <Button size="sm" variant="outline" className="mt-1">
                    Add to Cart
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};