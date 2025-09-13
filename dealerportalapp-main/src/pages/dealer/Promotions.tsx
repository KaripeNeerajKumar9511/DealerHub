import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Gift,
  Calendar,
  Target,
  Percent,
  Package2,
  ArrowRight,
  Clock,
  CheckCircle
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockPromotions, mockProducts } from "@/data/mockData";

export const Promotions = () => {
  const getPromotionTypeBadge = (type: string) => {
    const variants = {
      'Discount': 'default',
      'Bundle': 'secondary',
      'Free Goods': 'outline',
      'Seasonal': 'destructive'
    } as const;
    
    return (
      <Badge variant={variants[type as keyof typeof variants] || 'outline'}>
        {type}
      </Badge>
    );
  };

  const getPromotionIcon = (type: string) => {
    switch(type) {
      case 'Discount':
        return <Percent className="h-4 w-4" />;
      case 'Bundle':
        return <Package2 className="h-4 w-4" />;
      case 'Free Goods':
        return <Gift className="h-4 w-4" />;
      case 'Seasonal':
        return <Calendar className="h-4 w-4" />;
      default:
        return <Target className="h-4 w-4" />;
    }
  };

  const isPromotionActive = (validTo: string) => {
    return new Date(validTo) >= new Date();
  };

  const activePromotions = mockPromotions.filter(promo => isPromotionActive(promo.validTo));
  const expiredPromotions = mockPromotions.filter(promo => !isPromotionActive(promo.validTo));

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Trade Promotions & Schemes</h1>
          <p className="text-muted-foreground">Discover current offers and promotional schemes</p>
        </div>
        <Badge className="bg-gradient-primary text-lg px-4 py-2">
          {activePromotions.length} Active Offers
        </Badge>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Promotions</CardTitle>
            <Gift className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{activePromotions.length}</div>
            <p className="text-xs text-muted-foreground">Available now</p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Discount Offers</CardTitle>
            <Percent className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockPromotions.filter(p => p.type === 'Discount').length}
            </div>
            <p className="text-xs text-muted-foreground">Price reductions</p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bundle Deals</CardTitle>
            <Package2 className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockPromotions.filter(p => p.type === 'Bundle').length}
            </div>
            <p className="text-xs text-muted-foreground">Combo offers</p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Seasonal Offers</CardTitle>
            <Calendar className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockPromotions.filter(p => p.type === 'Seasonal').length}
            </div>
            <p className="text-xs text-muted-foreground">Limited time</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="shadow-card">
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Search promotions..."
                className="pl-10"
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="discount">Discount</SelectItem>
                <SelectItem value="bundle">Bundle</SelectItem>
                <SelectItem value="free-goods">Free Goods</SelectItem>
                <SelectItem value="seasonal">Seasonal</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Promotions Tabs */}
      <Tabs defaultValue="active" className="w-full">
        <TabsList>
          <TabsTrigger value="active">Active Promotions ({activePromotions.length})</TabsTrigger>
          <TabsTrigger value="upcoming">Coming Soon</TabsTrigger>
          <TabsTrigger value="expired">Expired ({expiredPromotions.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {activePromotions.map((promotion) => (
              <Card key={promotion.id} className="shadow-card border-l-4 border-l-primary">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      {getPromotionIcon(promotion.type)}
                      <CardTitle className="text-lg">{promotion.title}</CardTitle>
                    </div>
                    {getPromotionTypeBadge(promotion.type)}
                  </div>
                  <CardDescription>{promotion.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Promotion Details */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Valid From</p>
                      <p className="font-medium">{new Date(promotion.validFrom).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Valid Until</p>
                      <p className="font-medium">{new Date(promotion.validTo).toLocaleDateString()}</p>
                    </div>
                  </div>

                  {/* Discount Badge */}
                  {promotion.discount && (
                    <div className="bg-gradient-primary p-3 rounded-lg text-white text-center">
                      <p className="text-2xl font-bold">{promotion.discount}% OFF</p>
                      <p className="text-sm">Special Discount</p>
                    </div>
                  )}

                  {/* Eligible Products */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Eligible Products:</p>
                    <div className="flex flex-wrap gap-2">
                      {promotion.eligibleProducts.map(productId => {
                        const product = mockProducts.find(p => p.id === productId);
                        return product ? (
                          <Badge key={productId} variant="outline" className="text-xs">
                            {product.name}
                          </Badge>
                        ) : null;
                      })}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button className="flex-1 bg-gradient-primary">
                      Apply Offer
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                    <Button variant="outline">
                      View Details
                    </Button>
                  </div>

                  {/* Time Remaining */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>
                      {Math.ceil((new Date(promotion.validTo).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days remaining
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4">
          <Card className="shadow-card">
            <CardContent className="p-8 text-center">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Upcoming Promotions</h3>
              <p className="text-muted-foreground">Stay tuned for exciting new offers coming soon!</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expired" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {expiredPromotions.map((promotion) => (
              <Card key={promotion.id} className="shadow-card opacity-60">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      {getPromotionIcon(promotion.type)}
                      <CardTitle className="text-lg">{promotion.title}</CardTitle>
                    </div>
                    <Badge variant="outline">Expired</Badge>
                  </div>
                  <CardDescription>{promotion.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4" />
                    <span>Expired on {new Date(promotion.validTo).toLocaleDateString()}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};