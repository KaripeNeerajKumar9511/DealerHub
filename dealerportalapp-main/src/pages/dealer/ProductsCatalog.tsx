import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Filter, 
  ShoppingCart,
  Package,
  Plus,
  Minus,
  CreditCard,
  Truck,
  CheckCircle,
  X
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { mockProducts } from "@/data/mockData";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

export const ProductsCatalog = () => {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("credit_card");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [showPaymentSuccess, setShowPaymentSuccess] = useState(false);

  const addToCart = (productId: string) => {
    setCart(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => ({
      ...prev,
      [productId]: Math.max(0, (prev[productId] || 0) - 1)
    }));
  };

  const getStockBadge = (stock: number) => {
    if (stock > 30) return <Badge className="bg-success">In Stock</Badge>;
    if (stock > 10) return <Badge variant="secondary">Low Stock</Badge>;
    return <Badge variant="destructive">Out of Stock</Badge>;
  };

  const categories = [
    "all",
    "Premium Mobile Phones", 
    "Mid-Range Mobile Phones",
    "Professional Laptops",
    "Budget Laptops", 
    "Professional Tablets",
    "Budget Tablets"
  ];

  const filteredProducts = selectedCategory === "all" 
    ? mockProducts 
    : mockProducts.filter(product => product.category === selectedCategory);

  const groupedProducts = categories.slice(1).reduce((acc, category) => {
    acc[category] = mockProducts.filter(product => product.category === category);
    return acc;
  }, {} as Record<string, typeof mockProducts>);

  const getPricingTier = (category: string) => {
    if (category.includes("Premium") || category.includes("Professional")) {
      return { tier: "Premium", color: "text-blue-600", bgColor: "bg-blue-50 border-blue-200" };
    }
    if (category.includes("Mid-Range")) {
      return { tier: "Mid-Range", color: "text-blue-600", bgColor: "bg-blue-50 border-blue-200" };
    }
    return { tier: "Budget", color: "text-green-600", bgColor: "bg-green-50 border-green-200" };
  };

  const getCartTotal = () => {
    return Object.entries(cart).reduce((total, [productId, quantity]) => {
      const product = mockProducts.find(p => p.id === productId);
      return total + (product ? product.dealerPrice * quantity : 0);
    }, 0);
  };

  const getCartItems = () => {
    return Object.entries(cart)
      .filter(([_, quantity]) => quantity > 0)
      .map(([productId, quantity]) => {
        const product = mockProducts.find(p => p.id === productId);
        return product ? { ...product, quantity } : null;
      })
      .filter(Boolean);
  };

  const handleCheckout = () => {
    // Simulate order creation
    const orderId = `ORD-${Date.now()}`;
    const invoiceId = `INV-${Date.now()}`;
    
    // Mock order creation
    setTimeout(() => {
      setShowPaymentSuccess(true);
      setCart({});
      setShowCheckout(false);
      
      toast({
        title: "Order Placed Successfully!",
        description: `Order ID: ${orderId} | Invoice ID: ${invoiceId}`,
      });
    }, 2000);
  };

  const clearCart = () => {
    setCart({});
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Product Catalogue</h1>
          <p className="text-muted-foreground">Browse products by category with competitive dealer pricing</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
            <DialogTrigger asChild>
              <Button 
                className="bg-gradient-primary" 
                disabled={Object.values(cart).reduce((sum, qty) => sum + qty, 0) === 0}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Checkout ({Object.values(cart).reduce((sum, qty) => sum + qty, 0)} items)
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Checkout</DialogTitle>
                <DialogDescription>
                  Review your order and complete the purchase
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Order Summary */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Order Summary</h3>
                  <div className="space-y-3">
                    {getCartItems().map((item: any) => (
                      <div key={item.id} className="flex justify-between items-center p-3 border rounded-lg">
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                          <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">₹{(item.dealerPrice * item.quantity).toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">₹{item.dealerPrice.toLocaleString()} each</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t pt-3">
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>Total Amount:</span>
                      <span>₹{getCartTotal().toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Payment & Delivery */}
                <div className="space-y-6">
                  {/* Payment Method */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Payment Method</h3>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                      <div className="flex items-center space-x-2 p-3 border rounded-lg">
                        <RadioGroupItem value="credit_card" id="credit_card" />
                        <Label htmlFor="credit_card" className="flex items-center cursor-pointer">
                          <CreditCard className="h-4 w-4 mr-2" />
                          Credit/Debit Card
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 p-3 border rounded-lg">
                        <RadioGroupItem value="net_banking" id="net_banking" />
                        <Label htmlFor="net_banking" className="flex items-center cursor-pointer">
                          <Package className="h-4 w-4 mr-2" />
                          Net Banking
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 p-3 border rounded-lg">
                        <RadioGroupItem value="upi" id="upi" />
                        <Label htmlFor="upi" className="flex items-center cursor-pointer">
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          UPI Payment
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 p-3 border rounded-lg">
                        <RadioGroupItem value="cod" id="cod" />
                        <Label htmlFor="cod" className="flex items-center cursor-pointer">
                          <Truck className="h-4 w-4 mr-2" />
                          Cash on Delivery
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Delivery Address */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Delivery Address</h3>
                    <Textarea
                      placeholder="Enter your complete delivery address..."
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      className="min-h-[100px]"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      onClick={() => setShowCheckout(false)}
                      className="flex-1"
                    >
                      Continue Shopping
                    </Button>
                    <Button 
                      onClick={handleCheckout}
                      className="flex-1 bg-gradient-primary"
                      disabled={!deliveryAddress.trim()}
                    >
                      Place Order
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          
          {Object.values(cart).reduce((sum, qty) => sum + qty, 0) > 0 && (
            <Button variant="outline" onClick={clearCart}>
              <X className="h-4 w-4 mr-2" />
              Clear Cart
            </Button>
          )}
        </div>
      </div>

      {/* Filters */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Search & Filter Products</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Search products by name or SKU..."
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-56">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.slice(1).map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Category Overview Cards */}
      {selectedCategory === "all" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {Object.entries(groupedProducts).map(([category, products]) => {
            const pricingInfo = getPricingTier(category);
            const avgPrice = products.reduce((sum, p) => sum + p.dealerPrice, 0) / products.length;
            
            return (
              <Card key={category} className={`shadow-card border-2 ${pricingInfo.bgColor} cursor-pointer hover:shadow-lg transition-shadow`}
                    onClick={() => setSelectedCategory(category)}>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-base">{category}</CardTitle>
                    <Badge variant="outline" className={pricingInfo.color}>
                      {pricingInfo.tier}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Products:</span>
                      <span className="font-medium">{products.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Avg. Price:</span>
                      <span className="font-medium">₹{Math.round(avgPrice/1000)}K</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">In Stock:</span>
                      <span className="font-medium">{products.filter(p => p.stock > 0).length}</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full mt-3" size="sm">
                    View Products
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Products Grid */}
      <div className="space-y-6">
        {selectedCategory !== "all" && (
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={() => setSelectedCategory("all")}>
              ← Back to All Categories
            </Button>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold">{selectedCategory}</h2>
              <Badge variant="outline" className={getPricingTier(selectedCategory).color}>
                {getPricingTier(selectedCategory).tier}
              </Badge>
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
          <Card key={product.id} className="shadow-card">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <CardDescription>SKU: {product.sku}</CardDescription>
                </div>
                {product.isPromotional && (
                  <Badge variant="destructive" className="text-xs">PROMO</Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Product Image Placeholder */}
              <div className="w-full h-48 bg-gradient-secondary rounded-lg flex items-center justify-center">
                <Package className="h-16 w-16 text-muted-foreground" />
              </div>

              {/* Product Info */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm text-muted-foreground">{product.category}</p>
                  <Badge variant="outline" className={getPricingTier(product.category).color}>
                    {getPricingTier(product.category).tier}
                  </Badge>
                </div>
                <p className="text-sm">{product.description}</p>
              </div>

              {/* Price and Stock */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs text-muted-foreground">Dealer Price</p>
                    <p className="text-2xl font-bold text-primary">
                      ₹{product.dealerPrice.toLocaleString()}
                    </p>
                    {product.basePrice !== product.dealerPrice && (
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-muted-foreground line-through">
                          ₹{product.basePrice.toLocaleString()}
                        </p>
                        <Badge variant="destructive" className="text-xs">
                          {Math.round(((product.basePrice - product.dealerPrice) / product.basePrice) * 100)}% OFF
                        </Badge>
                      </div>
                    )}
                  </div>
                  {getStockBadge(product.stock)}
                </div>
                
                <div className="bg-secondary/30 p-2 rounded text-xs space-y-1">
                  <div className="flex justify-between">
                    <span>Your Margin:</span>
                    <span className="font-medium text-success">₹{((product.basePrice - product.dealerPrice) * 0.8).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Suggested Retail:</span>
                    <span className="font-medium">₹{(product.dealerPrice * 1.15).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="text-sm text-muted-foreground">
                <p>Available: {product.stock} {product.unit}</p>
              </div>

              {/* Cart Controls */}
              <div className="flex items-center gap-2">
                {cart[product.id] ? (
                  <div className="flex items-center gap-2 flex-1">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeFromCart(product.id)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="px-3 py-1 border rounded text-center min-w-[3rem]">
                      {cart[product.id]}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => addToCart(product.id)}
                      disabled={cart[product.id] >= product.stock}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                ) : (
                  <Button
                    className="flex-1 bg-gradient-primary"
                    onClick={() => addToCart(product.id)}
                    disabled={product.stock === 0}
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
          ))}
        </div>
      </div>

      {/* Payment Success Modal */}
      <Dialog open={showPaymentSuccess} onOpenChange={setShowPaymentSuccess}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-success" />
              Payment Successful!
            </DialogTitle>
            <DialogDescription>
              Your order has been placed successfully. You will receive a confirmation email shortly.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="bg-success/10 p-4 rounded-lg space-y-2">
              <p className="text-sm"><strong>Order ID:</strong> ORD-{Date.now().toString().slice(-6)}</p>
              <p className="text-sm"><strong>Invoice ID:</strong> INV-{Date.now().toString().slice(-6)}</p>
              <p className="text-sm"><strong>Payment Method:</strong> {paymentMethod.replace('_', ' ').toUpperCase()}</p>
              <p className="text-sm"><strong>Expected Delivery:</strong> 3-5 business days</p>
            </div>
            
            <Button 
              onClick={() => setShowPaymentSuccess(false)}
              className="w-full bg-gradient-primary"
            >
              Continue Shopping
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};