import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  Package, 
  ShoppingCart, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Eye,
  Plus
} from "lucide-react";
import { mockDealers, mockOrders, mockInvoices } from "@/data/mockData";
import axios from "axios";
import { useEffect, useState } from "react";

export const AdminDashboard = () => {
  // Calculate dashboard metrics
  const [totalDealers, setTotalDealers] = useState(0);
  const [activeDealers, setActiveDealers] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [outstandingAmount, setOutstandingAmount] = useState(0);


  
  const [topDealers, setTopDealers] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  useEffect(() => {
    fetchTotalDealers();
    fetchTotalOrders();
    fetchTotalRevenue();
    fetchOutstandingAmount();
    fetchTopDealers();
    fetchRecentOrders();
  }, []);

  const fetchTotalDealers = async () => {
    const response = await axios.get("http://127.0.0.1:8000/adminhub/total-dealers/");
    console.log("total dealers",response.data);
    setTotalDealers(response.data.totalDealers);
  };
  const fetchTotalOrders = async () => {
    const response = await axios.get("http://127.0.0.1:8000/adminhub/total-orders/");
    console.log("total orders",response.data);
    setTotalOrders(response.data.totalOrders);
  };
  const fetchTotalRevenue = async () => {
    const response = await axios.get("http://127.0.0.1:8000/adminhub/total-revenue-all-dealers/");
    console.log("total revenue",response.data);
    setTotalRevenue(response.data.totalRevenueAllDealers);
  };
  const fetchOutstandingAmount = async () => {
    const response = await axios.get("http://127.0.0.1:8000/adminhub/total-outstanding/");
    console.log("outstanding amount",response.data);
    setOutstandingAmount(response.data.totalOutstanding);
  };
  const fetchTopDealers = async () => {
    const response = await axios.get("http://127.0.0.1:8000/adminhub/top-dealers/");
    console.log("top dealers",response.data);
    setTopDealers(response.data.topDealers);
  };
  const fetchRecentOrders = async () => {
    const response = await axios.get("http://127.0.0.1:8000/adminhub/recent-orders/");
    console.log("recent orders",response.data);
    setRecentOrders(response.data.recentOrders);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your business overview.</p>
        </div>
        <Button className="bg-gradient-primary">
          <Plus className="h-4 w-4 mr-2" />
          Add New Dealer
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Dealers</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalDealers}</div>
            <p className="text-xs text-success flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              {activeDealers} active
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
            <p className="text-xs text-success flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(totalRevenue / 100000).toFixed(1)}L</div>
            <p className="text-xs text-success flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +8% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding</CardTitle>
            <Package className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{(outstandingAmount / 100000).toFixed(1)}L</div>
            <p className="text-xs text-warning flex items-center mt-1">
              <TrendingDown className="h-3 w-3 mr-1" />
              Needs attention
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performing Dealers */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Top Performing Dealers
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                View All
              </Button>
            </CardTitle>
            <CardDescription>Dealers ranked by sales achievement</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {topDealers.map((dealer, index) => (
              <div key={dealer.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium">{dealer.name}</p>
                    {/* <p className="text-sm text-muted-foreground">{dealer.territory}</p> */}
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{(dealer.revenue)}</p>
                  <Progress 
                    value={(dealer.revenue / totalRevenue) * 100} 
                    className="w-20 h-2"
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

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
            <CardDescription>Latest order activities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <div>
                  <p className="font-medium">{order.orderId}</p>
                  <p className="text-sm text-muted-foreground">{order.customer}</p>
                  <p className="text-xs text-muted-foreground">{order.orderDate}</p> 
                </div>
                <div className="text-right">
                  <p className="font-semibold">₹{(order.amount)}</p>
                  <Badge 
                    variant={
                      order.status === 'Unknown' ? 'default' : 
                      order.status === 'Shipped' ? 'secondary' : 'outline'
                    }
                  >
                    {order.status === 'Unknown' ? 'Delivered' : order.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};