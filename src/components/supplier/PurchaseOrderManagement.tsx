import { useState } from "react";
import { Plus, FileText, Eye, Edit, CreditCard, Smartphone, Banknote, Calendar, Download } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface PurchaseOrder {
  id: string;
  supplierId: string;
  supplierName: string;
  orderDate: string;
  expectedDelivery: string;
  items: Array<{
    name: string;
    quantity: number;
    unit: string;
    pricePerUnit: number;
    total: number;
  }>;
  totalAmount: number;
  status: "draft" | "sent" | "confirmed" | "delivered" | "cancelled";
  paymentStatus: "pending" | "partial" | "paid";
  paymentMethod?: "card" | "upi" | "cash";
  paymentDate?: string;
  notes?: string;
}

export const PurchaseOrderManagement = () => {
  const { toast } = useToast();
  const [orders, setOrders] = useState<PurchaseOrder[]>([
    {
      id: "PO-001",
      supplierId: "SUP-001",
      supplierName: "Green Valley Organic Farm",
      orderDate: "2024-01-20",
      expectedDelivery: "2024-01-22",
      items: [
        { name: "Fresh Tomatoes", quantity: 500, unit: "kg", pricePerUnit: 45, total: 22500 },
        { name: "Organic Spinach", quantity: 100, unit: "kg", pricePerUnit: 35, total: 3500 }
      ],
      totalAmount: 26000,
      status: "delivered",
      paymentStatus: "paid",
      paymentMethod: "upi",
      paymentDate: "2024-01-22",
      notes: "Quality excellent, delivered on time"
    },
    {
      id: "PO-002",
      supplierId: "SUP-002", 
      supplierName: "Fresh Fruits Cooperative",
      orderDate: "2024-01-19",
      expectedDelivery: "2024-01-21",
      items: [
        { name: "Fresh Bananas", quantity: 200, unit: "dozen", pricePerUnit: 60, total: 12000 },
        { name: "Oranges", quantity: 300, unit: "kg", pricePerUnit: 80, total: 24000 }
      ],
      totalAmount: 36000,
      status: "confirmed",
      paymentStatus: "pending",
      notes: "Premium quality fruits requested"
    },
    {
      id: "PO-003",
      supplierId: "SUP-003",
      supplierName: "Spice Gardens Limited",
      orderDate: "2024-01-18",
      expectedDelivery: "2024-01-25",
      items: [
        { name: "Coriander Seeds", quantity: 50, unit: "kg", pricePerUnit: 120, total: 6000 },
        { name: "Turmeric Powder", quantity: 25, unit: "kg", pricePerUnit: 200, total: 5000 }
      ],
      totalAmount: 11000,
      status: "sent",
      paymentStatus: "pending"
    }
  ]);

  const [isCreateOrderOpen, setIsCreateOrderOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<PurchaseOrder | null>(null);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [paymentForm, setPaymentForm] = useState({
    method: "",
    amount: "",
    date: new Date(),
    reference: "",
    notes: ""
  });

  const [orderForm, setOrderForm] = useState({
    supplierId: "",
    supplierName: "",
    expectedDelivery: new Date(),
    items: [{ name: "", quantity: "", unit: "kg", pricePerUnit: "" }],
    notes: ""
  });

  const suppliers = [
    { id: "SUP-001", name: "Green Valley Organic Farm" },
    { id: "SUP-002", name: "Fresh Fruits Cooperative" },
    { id: "SUP-003", name: "Spice Gardens Limited" }
  ];

  const getStatusColor = (status: string) => {
    const colors = {
      draft: "bg-gray-500/10 text-gray-500 border-gray-200",
      sent: "bg-blue-500/10 text-blue-500 border-blue-200",
      confirmed: "bg-yellow-500/10 text-yellow-500 border-yellow-200",
      delivered: "bg-green-500/10 text-green-500 border-green-200",
      cancelled: "bg-red-500/10 text-red-500 border-red-200"
    };
    return colors[status as keyof typeof colors];
  };

  const getPaymentStatusColor = (status: string) => {
    const colors = {
      pending: "bg-orange-500/10 text-orange-500 border-orange-200",
      partial: "bg-yellow-500/10 text-yellow-500 border-yellow-200",
      paid: "bg-green-500/10 text-green-500 border-green-200"
    };
    return colors[status as keyof typeof colors];
  };

  const getPaymentMethodIcon = (method?: string) => {
    switch (method) {
      case "card": return <CreditCard className="h-4 w-4" />;
      case "upi": return <Smartphone className="h-4 w-4" />;
      case "cash": return <Banknote className="h-4 w-4" />;
      default: return null;
    }
  };

  const handleCreateOrder = () => {
    if (!orderForm.supplierId || orderForm.items.some(item => !item.name || !item.quantity)) {
      toast({
        title: "Error",
        description: "Please fill all required fields",
        variant: "destructive",
      });
      return;
    }

    const items = orderForm.items.map(item => ({
      name: item.name,
      quantity: parseFloat(item.quantity),
      unit: item.unit,
      pricePerUnit: parseFloat(item.pricePerUnit),
      total: parseFloat(item.quantity) * parseFloat(item.pricePerUnit)
    }));

    const totalAmount = items.reduce((sum, item) => sum + item.total, 0);

    const newOrder: PurchaseOrder = {
      id: `PO-${String(orders.length + 1).padStart(3, '0')}`,
      supplierId: orderForm.supplierId,
      supplierName: orderForm.supplierName,
      orderDate: new Date().toISOString().split('T')[0],
      expectedDelivery: orderForm.expectedDelivery.toISOString().split('T')[0],
      items,
      totalAmount,
      status: "draft",
      paymentStatus: "pending",
      notes: orderForm.notes
    };

    setOrders([newOrder, ...orders]);
    resetOrderForm();
    setIsCreateOrderOpen(false);
    
    toast({
      title: "Success",
      description: "Purchase order created successfully",
    });
  };

  const handleRecordPayment = () => {
    if (!selectedOrder || !paymentForm.method || !paymentForm.amount) {
      toast({
        title: "Error",
        description: "Please fill all required fields",
        variant: "destructive",
      });
      return;
    }

    const updatedOrders = orders.map(order => 
      order.id === selectedOrder.id 
        ? {
            ...order,
            paymentStatus: (parseFloat(paymentForm.amount) >= order.totalAmount ? "paid" : "partial") as "paid" | "partial",
            paymentMethod: paymentForm.method as "card" | "upi" | "cash",
            paymentDate: paymentForm.date.toISOString().split('T')[0]
          }
        : order
    );

    setOrders(updatedOrders);
    setIsPaymentDialogOpen(false);
    setPaymentForm({ method: "", amount: "", date: new Date(), reference: "", notes: "" });
    
    toast({
      title: "Success",
      description: "Payment recorded successfully",
    });
  };

  const addOrderItem = () => {
    setOrderForm({
      ...orderForm,
      items: [...orderForm.items, { name: "", quantity: "", unit: "kg", pricePerUnit: "" }]
    });
  };

  const removeOrderItem = (index: number) => {
    setOrderForm({
      ...orderForm,
      items: orderForm.items.filter((_, i) => i !== index)
    });
  };

  const resetOrderForm = () => {
    setOrderForm({
      supplierId: "",
      supplierName: "",
      expectedDelivery: new Date(),
      items: [{ name: "", quantity: "", unit: "kg", pricePerUnit: "" }],
      notes: ""
    });
  };

  const handleDownloadPO = (order: PurchaseOrder) => {
    const poContent = `
PROMODE AGRO FARMS - PURCHASE ORDER
==================================

Purchase Order ID: ${order.id}
Date: ${order.orderDate}
Supplier: ${order.supplierName}
Expected Delivery: ${order.expectedDelivery}

ITEMS:
======
${order.items.map((item, index) => `
${index + 1}. ${item.name}
   Quantity: ${item.quantity} ${item.unit}
   Price per ${item.unit}: ₹${item.pricePerUnit}
   Total: ₹${item.total.toLocaleString()}
`).join('')}

TOTAL AMOUNT: ₹${order.totalAmount.toLocaleString()}

Status: ${order.status.toUpperCase()}
Payment Status: ${order.paymentStatus.toUpperCase()}
${order.paymentMethod ? `Payment Method: ${order.paymentMethod.toUpperCase()}` : ''}
${order.paymentDate ? `Payment Date: ${order.paymentDate}` : ''}

${order.notes ? `Notes: ${order.notes}` : ''}

Generated on: ${new Date().toLocaleString()}
    `;

    const blob = new Blob([poContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${order.id}-purchase-order.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: "Success",
      description: "Purchase order downloaded successfully",
    });
  };

  return (
    <div className="space-y-6">
      <Card className="glass-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Purchase Order Management
              </CardTitle>
              <CardDescription>
                Create and manage purchase orders with suppliers
              </CardDescription>
            </div>
            
            <Dialog open={isCreateOrderOpen} onOpenChange={setIsCreateOrderOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-primary hover:bg-gradient-primary/90">
                  <Plus className="h-4 w-4 mr-2" />
                  Create PO
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create Purchase Order</DialogTitle>
                  <DialogDescription>
                    Generate a new purchase order for supplier
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Supplier *</label>
                      <Select 
                        value={orderForm.supplierId} 
                        onValueChange={(value) => {
                          const supplier = suppliers.find(s => s.id === value);
                          setOrderForm({ 
                            ...orderForm, 
                            supplierId: value, 
                            supplierName: supplier?.name || ""
                          });
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select supplier" />
                        </SelectTrigger>
                        <SelectContent>
                          {suppliers.map((supplier) => (
                            <SelectItem key={supplier.id} value={supplier.id}>
                              {supplier.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Expected Delivery</label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !orderForm.expectedDelivery && "text-muted-foreground"
                            )}
                          >
                            <Calendar className="mr-2 h-4 w-4" />
                            {orderForm.expectedDelivery ? format(orderForm.expectedDelivery, "PPP") : <span>Pick a date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <CalendarComponent
                            mode="single"
                            selected={orderForm.expectedDelivery}
                            onSelect={(date) => date && setOrderForm({ ...orderForm, expectedDelivery: date })}
                            initialFocus
                            className="p-3 pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium">Order Items *</label>
                      <Button type="button" variant="outline" size="sm" onClick={addOrderItem}>
                        <Plus className="h-3 w-3 mr-1" />
                        Add Item
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {orderForm.items.map((item, index) => (
                        <div key={index} className="grid grid-cols-12 gap-2 p-2 border rounded">
                          <div className="col-span-4">
                            <Input
                              placeholder="Item name"
                              value={item.name}
                              onChange={(e) => {
                                const newItems = [...orderForm.items];
                                newItems[index].name = e.target.value;
                                setOrderForm({ ...orderForm, items: newItems });
                              }}
                            />
                          </div>
                          <div className="col-span-2">
                            <Input
                              placeholder="Qty"
                              type="number"
                              value={item.quantity}
                              onChange={(e) => {
                                const newItems = [...orderForm.items];
                                newItems[index].quantity = e.target.value;
                                setOrderForm({ ...orderForm, items: newItems });
                              }}
                            />
                          </div>
                          <div className="col-span-2">
                            <Select 
                              value={item.unit} 
                              onValueChange={(value) => {
                                const newItems = [...orderForm.items];
                                newItems[index].unit = value;
                                setOrderForm({ ...orderForm, items: newItems });
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="kg">kg</SelectItem>
                                <SelectItem value="gram">gram</SelectItem>
                                <SelectItem value="dozen">dozen</SelectItem>
                                <SelectItem value="piece">piece</SelectItem>
                                <SelectItem value="bunch">bunch</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="col-span-2">
                            <Input
                              placeholder="Price"
                              type="number"
                              value={item.pricePerUnit}
                              onChange={(e) => {
                                const newItems = [...orderForm.items];
                                newItems[index].pricePerUnit = e.target.value;
                                setOrderForm({ ...orderForm, items: newItems });
                              }}
                            />
                          </div>
                          <div className="col-span-2 flex items-center">
                            <span className="text-sm font-medium">
                              ₹{(parseFloat(item.quantity) * parseFloat(item.pricePerUnit) || 0).toLocaleString()}
                            </span>
                            {orderForm.items.length > 1 && (
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeOrderItem(index)}
                                className="ml-2 text-red-500 hover:text-red-700"
                              >
                                ×
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Notes</label>
                    <Textarea
                      placeholder="Additional notes or requirements"
                      value={orderForm.notes}
                      onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleCreateOrder} className="flex-1">
                    Create Purchase Order
                  </Button>
                  <Button variant="outline" onClick={() => setIsCreateOrderOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {orders.map((order) => (
              <Card key={order.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="font-mono text-xs">
                        {order.id}
                      </Badge>
                      <Badge className={getStatusColor(order.status)}>
                        {order.status}
                      </Badge>
                      <Badge className={getPaymentStatusColor(order.paymentStatus)}>
                        {order.paymentStatus}
                      </Badge>
                      {order.paymentMethod && (
                        <Badge variant="outline" className="flex items-center gap-1">
                          {getPaymentMethodIcon(order.paymentMethod)}
                          {order.paymentMethod.toUpperCase()}
                        </Badge>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-xl">₹{order.totalAmount.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">{order.orderDate}</div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="font-semibold text-lg">{order.supplierName}</h4>
                      <p className="text-sm text-muted-foreground">Expected: {order.expectedDelivery}</p>
                    </div>
                    <div>
                      <p className="text-sm"><strong>Items:</strong> {order.items.length}</p>
                      {order.paymentDate && (
                        <p className="text-sm"><strong>Paid on:</strong> {order.paymentDate}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setSelectedOrder(order)}
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleDownloadPO(order)}
                    >
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </Button>
                    {order.paymentStatus === "pending" && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => {
                          setSelectedOrder(order);
                          setIsPaymentDialogOpen(true);
                        }}
                      >
                        <CreditCard className="h-3 w-3 mr-1" />
                        Record Payment
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Order Details Dialog */}
      <Dialog open={!!selectedOrder && !isPaymentDialogOpen} onOpenChange={(open) => !open && setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Purchase Order Details - {selectedOrder?.id}</DialogTitle>
            <DialogDescription>
              Complete order information and items
            </DialogDescription>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p><strong>Supplier:</strong> {selectedOrder.supplierName}</p>
                  <p><strong>Order Date:</strong> {selectedOrder.orderDate}</p>
                  <p><strong>Expected Delivery:</strong> {selectedOrder.expectedDelivery}</p>
                </div>
                <div>
                  <p><strong>Status:</strong> <Badge className={getStatusColor(selectedOrder.status)}>{selectedOrder.status}</Badge></p>
                  <p><strong>Payment:</strong> <Badge className={getPaymentStatusColor(selectedOrder.paymentStatus)}>{selectedOrder.paymentStatus}</Badge></p>
                  {selectedOrder.paymentMethod && (
                    <p><strong>Payment Method:</strong> {selectedOrder.paymentMethod.toUpperCase()}</p>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Order Items</h4>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                      <div>
                        <span className="font-medium">{item.name}</span>
                        <span className="text-sm text-muted-foreground ml-2">
                          ({item.quantity} {item.unit} × ₹{item.pricePerUnit})
                        </span>
                      </div>
                      <span className="font-semibold">₹{item.total.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center mt-4 pt-2 border-t">
                  <span className="font-semibold text-lg">Total Amount:</span>
                  <span className="font-bold text-xl">₹{selectedOrder.totalAmount.toLocaleString()}</span>
                </div>
              </div>

              {selectedOrder.notes && (
                <div>
                  <h4 className="font-medium mb-2">Notes</h4>
                  <p className="text-sm text-muted-foreground">{selectedOrder.notes}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Payment Recording Dialog */}
      <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Record Payment - {selectedOrder?.id}</DialogTitle>
            <DialogDescription>
              Record payment details for this purchase order
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Payment Method *</label>
              <Select value={paymentForm.method} onValueChange={(value) => setPaymentForm({ ...paymentForm, method: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="card">Card Payment</SelectItem>
                  <SelectItem value="upi">UPI</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Amount *</label>
                <Input
                  type="number"
                  placeholder="Payment amount"
                  value={paymentForm.amount}
                  onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })}
                />
                {selectedOrder && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Total: ₹{selectedOrder.totalAmount.toLocaleString()}
                  </p>
                )}
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Payment Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !paymentForm.date && "text-muted-foreground"
                      )}
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      {paymentForm.date ? format(paymentForm.date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <CalendarComponent
                      mode="single"
                      selected={paymentForm.date}
                      onSelect={(date) => date && setPaymentForm({ ...paymentForm, date })}
                      initialFocus
                      className="p-3 pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Reference/Transaction ID</label>
              <Input
                placeholder="Payment reference"
                value={paymentForm.reference}
                onChange={(e) => setPaymentForm({ ...paymentForm, reference: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Notes</label>
              <Textarea
                placeholder="Payment notes"
                value={paymentForm.notes}
                onChange={(e) => setPaymentForm({ ...paymentForm, notes: e.target.value })}
              />
            </div>
          </div>
          <div className="flex gap-2 pt-4">
            <Button onClick={handleRecordPayment} className="flex-1">
              Record Payment
            </Button>
            <Button variant="outline" onClick={() => setIsPaymentDialogOpen(false)}>
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};