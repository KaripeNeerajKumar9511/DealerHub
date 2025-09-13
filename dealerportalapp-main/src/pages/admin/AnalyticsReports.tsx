import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp,
  TrendingDown,
  Users,
  Package,
  FileText,
  CreditCard,
  Download,
  Calendar,
  BarChart3,
  PieChart
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { mockDealers, mockOrders, mockInvoices, mockProducts } from "@/data/mockData";
import { useState } from "react";

export const AnalyticsReports = () => {
  const [selectedDealer, setSelectedDealer] = useState("all");
  const [selectedPeriod, setSelectedPeriod] = useState("monthly");

  const getAnalyticsData = () => {
    const filteredOrders = selectedDealer === "all" 
      ? mockOrders 
      : mockOrders.filter(order => order.dealerId === selectedDealer);
    
    const filteredInvoices = selectedDealer === "all" 
      ? mockInvoices 
      : mockInvoices.filter(invoice => invoice.dealerId === selectedDealer);

    // Sales Analytics
    const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.totalAmount, 0);
    const totalOrders = filteredOrders.length;
    const averageOrderValue = totalRevenue / totalOrders || 0;
    
    // Invoice Analytics
    const totalInvoices = filteredInvoices.length;
    const paidInvoices = filteredInvoices.filter(inv => inv.status === 'Paid').length;
    const overdueInvoices = filteredInvoices.filter(inv => inv.status === 'Overdue').length;
    const paymentRate = (paidInvoices / totalInvoices) * 100 || 0;

    // Dealer Performance
    const dealerPerformance = mockDealers.map(dealer => ({
      ...dealer,
      orders: mockOrders.filter(order => order.dealerId === dealer.id).length,
      revenue: mockOrders.filter(order => order.dealerId === dealer.id)
        .reduce((sum, order) => sum + order.totalAmount, 0),
      performance: (dealer.salesAchieved / dealer.salesTarget) * 100
    })).sort((a, b) => b.revenue - a.revenue);

    // Product Performance
    const productCategories = mockProducts.reduce((acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = { count: 0, revenue: 0 };
      }
      acc[product.category].count++;
      acc[product.category].revenue += product.dealerPrice * Math.floor(Math.random() * 20 + 5);
      return acc;
    }, {} as Record<string, { count: number; revenue: number }>);

    return {
      totalRevenue,
      totalOrders,
      averageOrderValue,
      totalInvoices,
      paymentRate,
      overdueInvoices,
      dealerPerformance,
      productCategories
    };
  };

  const analytics = getAnalyticsData();

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics & Reports</h1>
          <p className="text-muted-foreground">Comprehensive business insights and performance metrics</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Schedule Report
          </Button>
          <Button className="bg-gradient-primary">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Report Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Dealer Filter</label>
              <Select value={selectedDealer} onValueChange={setSelectedDealer}>
                <SelectTrigger>
                  <SelectValue placeholder="Select dealer" />
                </SelectTrigger>
                <SelectContent className="bg-background border shadow-lg z-50">
                  <SelectItem value="all">All Dealers</SelectItem>
                  {mockDealers.map(dealer => (
                    <SelectItem key={dealer.id} value={dealer.id}>{dealer.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Time Period</label>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent className="bg-background border shadow-lg z-50">
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-success" />
              <span className="text-2xl font-bold">₹{(analytics.totalRevenue / 100000).toFixed(1)}L</span>
            </div>
            <p className="text-xs text-success mt-1">↑ 12.5% from last month</p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-primary" />
              <span className="text-2xl font-bold">{analytics.totalOrders}</span>
            </div>
            <p className="text-xs text-success mt-1">↑ 8.3% from last month</p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Order Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-blue-600" />
              <span className="text-2xl font-bold">₹{Math.round(analytics.averageOrderValue / 1000)}K</span>
            </div>
            <p className="text-xs text-success mt-1">↑ 5.2% from last month</p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Payment Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-success" />
              <span className="text-2xl font-bold">{analytics.paymentRate.toFixed(1)}%</span>
            </div>
            <p className="text-xs text-destructive mt-1">↓ 2.1% from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performing Dealers */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Top Performing Dealers
            </CardTitle>
            <CardDescription>Based on revenue and target achievement</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analytics.dealerPerformance.slice(0, 5).map((dealer, index) => (
                <div key={dealer.id} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{dealer.name}</p>
                      <p className="text-sm text-muted-foreground">{dealer.territory}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₹{(dealer.revenue / 100000).toFixed(1)}L</p>
                    <div className="flex items-center gap-2">
                      <Progress value={dealer.performance} className="w-16 h-2" />
                      <span className="text-xs text-muted-foreground">{dealer.performance.toFixed(0)}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Product Category Performance */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Product Category Performance
            </CardTitle>
            <CardDescription>Revenue distribution by category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(analytics.productCategories).map(([category, data]) => {
                const percentage = (data.revenue / Object.values(analytics.productCategories).reduce((sum, cat) => sum + cat.revenue, 0)) * 100;
                return (
                  <div key={category} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{category}</span>
                      <span className="text-sm text-muted-foreground">₹{(data.revenue / 1000).toFixed(0)}K</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={percentage} className="flex-1 h-2" />
                      <span className="text-xs text-muted-foreground w-12">{percentage.toFixed(1)}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Outstanding Invoices Alert */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Outstanding Invoices
            </CardTitle>
            <CardDescription>Invoices requiring attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-destructive/10 rounded-lg border border-destructive/20">
                <div className="flex items-center gap-3">
                  <TrendingDown className="h-5 w-5 text-destructive" />
                  <div>
                    <p className="font-medium text-destructive">Overdue Invoices</p>
                    <p className="text-sm text-muted-foreground">{analytics.overdueInvoices} invoices</p>
                  </div>
                </div>
                <Badge variant="destructive">{analytics.overdueInvoices}</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-blue-600">Due This Week</p>
                    <p className="text-sm text-muted-foreground">Estimated 8 invoices</p>
                  </div>
                </div>
                <Badge variant="outline" className="text-blue-600 border-blue-200">8</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg border border-success/20">
                <div className="flex items-center gap-3">
                  <TrendingUp className="h-5 w-5 text-success" />
                  <div>
                    <p className="font-medium text-success">Paid This Month</p>
                    <p className="text-sm text-muted-foreground">Payment rate: {analytics.paymentRate.toFixed(1)}%</p>
                  </div>
                </div>
                <Badge className="bg-success">{analytics.paymentRate.toFixed(0)}%</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Quick Reports
            </CardTitle>
            <CardDescription>Generate specific reports instantly</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Sales Performance Report
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="h-4 w-4 mr-2" />
                Dealer Performance Analysis
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Package className="h-4 w-4 mr-2" />
                Inventory Movement Report
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <CreditCard className="h-4 w-4 mr-2" />
                Financial Summary
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <TrendingUp className="h-4 w-4 mr-2" />
                Growth Trend Analysis
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};