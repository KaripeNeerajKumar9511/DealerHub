import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Search, 
  Package, 
  Eye, 
  Download,
  Filter,
  Calendar,
  Truck,
  Plus,
  X,
  ShoppingCart,
  Zap
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { extendedMockOrders, mockProducts } from "@/data/mockData";
import { useState } from "react";

interface OrderLineItem {
  productId: string;
  productName: string;
  quantity: number;
  uom: string;
  rate: number;
  value: number;
}

export const MyOrders = () => {
  const [isCreateOrderOpen, setIsCreateOrderOpen] = useState(false);
  const [orderItems, setOrderItems] = useState<OrderLineItem[]>([
    {
      productId: '',
      productName: '',
      quantity: 1,
      uom: 'Each',
      rate: 0,
      value: 0
    }
  ]);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const getStatusBadge = (status: string) => {
    const variants = {
      'Delivered': 'default',
      'Shipped': 'secondary', 
      'Approved': 'outline',
      'Pending': 'destructive'
    } as const;
    
    return (
      <Badge variant={variants[status as keyof typeof variants] || 'outline'}>
        {status}
      </Badge>
    );
  };

  const filterOrdersByStatus = (status?: string) => {
    if (!status || status === 'all') return extendedMockOrders;
    return extendedMockOrders.filter(order => order.status === status);
  };

  const addOrderItem = () => {
    setOrderItems([...orderItems, {
      productId: '',
      productName: '',
      quantity: 1,
      uom: 'Each',
      rate: 0,
      value: 0
    }]);
  };

  const removeOrderItem = (index: number) => {
    if (orderItems.length > 1) {
      setOrderItems(orderItems.filter((_, i) => i !== index));
    }
  };

  const updateOrderItem = (index: number, field: keyof OrderLineItem, value: any) => {
    const updated = [...orderItems];
    updated[index] = { ...updated[index], [field]: value };
    
    // Auto-calculate value when quantity or rate changes
    if (field === 'quantity' || field === 'rate') {
      updated[index].value = updated[index].quantity * updated[index].rate;
    }
    
    // Auto-fill product details when product is selected
    if (field === 'productId') {
      const product = mockProducts.find(p => p.id === value);
      if (product) {
        updated[index].productName = product.name;
        updated[index].rate = product.dealerPrice;
        updated[index].value = updated[index].quantity * product.dealerPrice;
      }
    }
    
    setOrderItems(updated);
  };

  const getTotalOrderValue = () => {
    return orderItems.reduce((sum, item) => sum + item.value, 0);
  };

  const handleCreateOrder = () => {
    // Here you would integrate with SAP S/4HANA API
    console.log('Creating order with SAP S/4HANA integration...', {
      items: orderItems,
      deliveryAddress,
      orderNotes,
      totalValue: getTotalOrderValue()
    });
    
    // Show success message and close modal
    setIsCreateOrderOpen(false);
    
    // Reset form
    setOrderItems([{
      productId: '',
      productName: '',
      quantity: 1,
      uom: 'Each',
      rate: 0,
      value: 0
    }]);
    setDeliveryAddress('');
    setOrderNotes('');
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Orders</h1>
          <p className="text-muted-foreground">Track and manage your order history</p>
        </div>
        <Dialog open={isCreateOrderOpen} onOpenChange={setIsCreateOrderOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary">
              <Plus className="h-4 w-4 mr-2" />
              Create Sales Order
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Create Sales Order
              </DialogTitle>
              <DialogDescription>
                Create a new sales order that will be integrated with SAP S/4HANA Public Cloud
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6 py-4">
              {/* Order Items */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-base font-semibold">Order Items</Label>
                  <Button variant="outline" size="sm" onClick={addOrderItem}>
                    <Plus className="h-4 w-4 mr-1" />
                    Add Item
                  </Button>
                </div>
                
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead className="w-24">Qty</TableHead>
                        <TableHead className="w-20">UOM</TableHead>
                        <TableHead className="w-32">Rate (₹)</TableHead>
                        <TableHead className="w-32">Value (₹)</TableHead>
                        <TableHead className="w-12"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {orderItems.map((item, index) => (
                        <TableRow key={index}>
                          <TableCell>
                            <Select
                              value={item.productId}
                              onValueChange={(value) => updateOrderItem(index, 'productId', value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select product..." />
                              </SelectTrigger>
                              <SelectContent>
                                {mockProducts.map((product) => (
                                  <SelectItem key={product.id} value={product.id}>
                                    {product.name} - {product.sku}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateOrderItem(index, 'quantity', Number(e.target.value))}
                              min="1"
                            />
                          </TableCell>
                          <TableCell>
                            <Select
                              value={item.uom}
                              onValueChange={(value) => updateOrderItem(index, 'uom', value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Each">Each</SelectItem>
                                <SelectItem value="Box">Box</SelectItem>
                                <SelectItem value="Case">Case</SelectItem>
                                <SelectItem value="Dozen">Dozen</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={item.rate}
                              onChange={(e) => updateOrderItem(index, 'rate', Number(e.target.value))}
                              min="0"
                              step="0.01"
                            />
                          </TableCell>
                          <TableCell>
                            <div className="font-semibold">
                              ₹{item.value.toLocaleString()}
                            </div>
                          </TableCell>
                          <TableCell>
                            {orderItems.length > 1 && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeOrderItem(index)}
                                className="text-destructive hover:text-destructive"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                
                {/* Total */}
                <div className="flex justify-end">
                  <div className="bg-secondary/50 p-3 rounded-lg">
                    <div className="text-sm text-muted-foreground">Total Order Value</div>
                    <div className="text-xl font-bold text-primary">
                      ₹{getTotalOrderValue().toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Details */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">Delivery Information</Label>
                <div className="space-y-2">
                  <Label htmlFor="delivery-address">Delivery Address</Label>
                  <Input
                    id="delivery-address"
                    placeholder="Enter delivery address..."
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="order-notes">Order Notes (Optional)</Label>
                  <Input
                    id="order-notes"
                    placeholder="Special instructions or notes..."
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                  />
                </div>
              </div>

              {/* SAP Integration Info */}
              <div className="bg-gradient-secondary p-4 rounded-lg border border-primary/20">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="h-4 w-4 text-primary" />
                  <span className="font-semibold">SAP S/4HANA Integration</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  This order will be automatically synced with SAP S/4HANA Public Cloud for seamless 
                  processing, inventory management, and delivery tracking.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button variant="outline" onClick={() => setIsCreateOrderOpen(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleCreateOrder}
                  className="bg-gradient-primary"
                  disabled={orderItems.some(item => !item.productId || item.quantity <= 0)}
                >
                  <Zap className="h-4 w-4 mr-2" />
                  Create Order via SAP S/4HANA
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card className="shadow-card">
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Search orders by ID or product..."
                className="pl-10"
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Approved">Approved</SelectItem>
                <SelectItem value="Shipped">Shipped</SelectItem>
                <SelectItem value="Delivered">Delivered</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Calendar className="h-4 w-4 mr-2" />
              Date Range
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Orders Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Orders ({extendedMockOrders.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({filterOrdersByStatus('Pending').length})</TabsTrigger>
          <TabsTrigger value="shipped">Shipped ({filterOrdersByStatus('Shipped').length})</TabsTrigger>
          <TabsTrigger value="delivered">Delivered ({filterOrdersByStatus('Delivered').length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <OrdersTable orders={extendedMockOrders} />
        </TabsContent>
        
        <TabsContent value="pending" className="space-y-4">
          <OrdersTable orders={filterOrdersByStatus('Pending')} />
        </TabsContent>
        
        <TabsContent value="shipped" className="space-y-4">
          <OrdersTable orders={filterOrdersByStatus('Shipped')} />
        </TabsContent>
        
        <TabsContent value="delivered" className="space-y-4">
          <OrdersTable orders={filterOrdersByStatus('Delivered')} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

const OrdersTable = ({ orders }: { orders: any[] }) => {
  return (
    <Card className="shadow-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order ID</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Products</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Tracking</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="font-medium">{order.id}</TableCell>
              <TableCell>{new Date(order.orderDate).toLocaleDateString()}</TableCell>
              <TableCell>
                <div>
                  <p className="font-medium">{order.items[0]?.productName}</p>
                  {order.items.length > 1 && (
                    <p className="text-sm text-muted-foreground">
                      +{order.items.length - 1} more items
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    Qty: {order.items.reduce((sum: number, item: any) => sum + item.quantity, 0)}
                  </p>
                </div>
              </TableCell>
              <TableCell>
                <p className="font-semibold">₹{(order.totalAmount / 100000).toFixed(1)}L</p>
              </TableCell>
              <TableCell>
                <Badge variant={
                  order.status === 'Delivered' ? 'default' : 
                  order.status === 'Shipped' ? 'secondary' :
                  order.status === 'Approved' ? 'outline' : 'destructive'
                }>
                  {order.status}
                </Badge>
              </TableCell>
              <TableCell>
                {order.trackingNumber ? (
                  <div className="flex items-center gap-1">
                    <Truck className="h-3 w-3" />
                    <span className="text-xs">{order.trackingNumber}</span>
                  </div>
                ) : (
                  <span className="text-xs text-muted-foreground">N/A</span>
                )}
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-3 w-3 mr-1" />
                    Invoice
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
};