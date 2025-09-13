import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  TrendingDown,
  Target,
  Award,
  Clock,
  Users,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Star
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockPerformanceKPIs, mockDealers } from "@/data/mockData";

export const Performance = () => {
  const currentKPI = mockPerformanceKPIs[0]; // Current month
  const previousKPI = mockPerformanceKPIs[1]; // Previous month
  const dealer = mockDealers[0];
  
  const salesGrowth = ((currentKPI.salesAchieved - previousKPI.salesAchieved) / previousKPI.salesAchieved) * 100;
  const orderGrowth = ((currentKPI.orderCount - previousKPI.orderCount) / previousKPI.orderCount) * 100;
  const salesProgress = (currentKPI.salesAchieved / currentKPI.salesTarget) * 100;

  const getTrendIcon = (value: number) => {
    return value >= 0 ? (
      <TrendingUp className="h-4 w-4 text-success" />
    ) : (
      <TrendingDown className="h-4 w-4 text-destructive" />
    );
  };

  const getTrendColor = (value: number) => {
    return value >= 0 ? 'text-success' : 'text-destructive';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Performance & KPIs</h1>
          <p className="text-muted-foreground">Track your sales performance and key metrics</p>
        </div>
        <Select defaultValue="2024-01">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2024-01">Jan 2024</SelectItem>
            <SelectItem value="2023-12">Dec 2023</SelectItem>
            <SelectItem value="2023-11">Nov 2023</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sales Achievement</CardTitle>
            <Target className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{salesProgress.toFixed(1)}%</div>
            <div className="flex items-center text-xs mt-1">
              {getTrendIcon(salesGrowth)}
              <span className={getTrendColor(salesGrowth)}>
                {Math.abs(salesGrowth).toFixed(1)}% from last month
              </span>
            </div>
            <Progress value={salesProgress} className="mt-3" />
            <p className="text-xs text-muted-foreground mt-1">
              ₹{(currentKPI.salesAchieved / 100000).toFixed(1)}L / ₹{(currentKPI.salesTarget / 100000).toFixed(1)}L
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Territory Ranking</CardTitle>
            <Award className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">#{currentKPI.territoryRanking}</div>
            <p className="text-xs text-muted-foreground">
              out of {currentKPI.totalTerritories} territories
            </p>
            <div className="mt-2">
              <Badge variant={currentKPI.territoryRanking <= 3 ? 'default' : 'secondary'}>
                {currentKPI.territoryRanking <= 3 ? 'Top Performer' : 'Good Performance'}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Orders This Month</CardTitle>
            <BarChart3 className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentKPI.orderCount}</div>
            <div className="flex items-center text-xs mt-1">
              {getTrendIcon(orderGrowth)}
              <span className={getTrendColor(orderGrowth)}>
                {Math.abs(orderGrowth).toFixed(1)}% from last month
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Avg Order Value: ₹{(currentKPI.avgOrderValue / 1000).toFixed(0)}K
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customer Rating</CardTitle>
            <Star className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold flex items-center gap-1">
              {currentKPI.customerSatisfaction}
              <Star className="h-5 w-5 fill-blue-600 text-blue-600" />
            </div>
            <p className="text-xs text-muted-foreground">
              Customer satisfaction score
            </p>
            <Progress value={currentKPI.customerSatisfaction * 20} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Detailed Performance Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sales">Sales Analysis</TabsTrigger>
          <TabsTrigger value="operational">Operational KPIs</TabsTrigger>
          <TabsTrigger value="benchmarks">Benchmarks</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Sales Performance Card */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Monthly Sales Performance</CardTitle>
                <CardDescription>Current vs Previous Month Comparison</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Current Month</p>
                    <p className="text-2xl font-bold text-primary">
                      ₹{(currentKPI.salesAchieved / 100000).toFixed(1)}L
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Target: ₹{(currentKPI.salesTarget / 100000).toFixed(1)}L
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Previous Month</p>
                    <p className="text-2xl font-bold">
                      ₹{(previousKPI.salesAchieved / 100000).toFixed(1)}L
                    </p>
                    <div className="flex items-center gap-1">
                      {getTrendIcon(salesGrowth)}
                      <span className={`text-xs ${getTrendColor(salesGrowth)}`}>
                        {salesGrowth >= 0 ? '+' : ''}{salesGrowth.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Operational Metrics Card */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Operational Metrics</CardTitle>
                <CardDescription>Key operational performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Payment Timeline</span>
                  </div>
                  <span className="font-semibold">{currentKPI.paymentTimeline} days</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <ArrowDownRight className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Return Rate</span>
                  </div>
                  <span className="font-semibold">{currentKPI.returnRate}%</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Orders Count</span>
                  </div>
                  <span className="font-semibold">{currentKPI.orderCount}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sales" className="space-y-4">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Sales Analysis</CardTitle>
              <CardDescription>Detailed breakdown of your sales performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-secondary/20 rounded-lg">
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold text-primary">₹{(currentKPI.salesAchieved / 100000).toFixed(1)}L</p>
                </div>
                <div className="text-center p-4 bg-secondary/20 rounded-lg">
                  <p className="text-sm text-muted-foreground">Average Order Value</p>
                  <p className="text-2xl font-bold">₹{(currentKPI.avgOrderValue / 1000).toFixed(0)}K</p>
                </div>
                <div className="text-center p-4 bg-secondary/20 rounded-lg">
                  <p className="text-sm text-muted-foreground">Orders Placed</p>
                  <p className="text-2xl font-bold">{currentKPI.orderCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="operational" className="space-y-4">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Operational KPIs</CardTitle>
              <CardDescription>Key operational performance indicators</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Payment Timeline Performance</span>
                    <span className="text-sm">{currentKPI.paymentTimeline} days (Target: 30 days)</span>
                  </div>
                  <Progress value={(30 - currentKPI.paymentTimeline) / 30 * 100} />
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Return Rate</span>
                    <span className="text-sm">{currentKPI.returnRate}% (Target: &lt;3%)</span>
                  </div>
                  <Progress value={currentKPI.returnRate <= 3 ? 100 : (3 - currentKPI.returnRate) / 3 * 100} />
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Customer Satisfaction</span>
                    <span className="text-sm">{currentKPI.customerSatisfaction}/5 (Target: &gt;4.0)</span>
                  </div>
                  <Progress value={currentKPI.customerSatisfaction * 20} />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="benchmarks" className="space-y-4">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Performance Benchmarks</CardTitle>
              <CardDescription>How you compare against territory averages</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-secondary/20 rounded-lg">
                  <p className="font-medium">Territory Ranking</p>
                  <p className="text-2xl font-bold text-primary">#{currentKPI.territoryRanking}</p>
                  <p className="text-sm text-muted-foreground">out of {currentKPI.totalTerritories} dealers</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};