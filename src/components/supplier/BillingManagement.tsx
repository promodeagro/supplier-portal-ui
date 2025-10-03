import { useState } from "react";
import { Receipt, Download, Eye, Calendar, CreditCard, Smartphone, Banknote, Filter, DollarSign, CheckCircle, Clock, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface BillingRecord {
  id: string;
  supplierId: string;
  supplierName: string;
  poId: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  amount: number;
  paidAmount: number;
  paymentStatus: "paid" | "partial" | "overdue" | "pending";
  paymentMethod?: "card" | "upi" | "cash";
  paymentDate?: string;
  items: Array<{
    description: string;
    quantity: number;
    rate: number;
    amount: number;
  }>;
  taxAmount: number;
  totalAmount: number;
  notes?: string;
}

export const BillingManagement = () => {
  const { toast } = useToast();
  const [billingRecords, setBillingRecords] = useState<BillingRecord[]>([
    {
      id: "INV-001",
      supplierId: "SUP-001",
      supplierName: "Green Valley Organic Farm",
      poId: "PO-001",
      invoiceNumber: "GV-2024-001",
      invoiceDate: "2024-01-22",
      dueDate: "2024-02-21",
      amount: 26000,
      paidAmount: 26000,
      paymentStatus: "paid",
      paymentMethod: "upi",
      paymentDate: "2024-01-22",
      items: [
        { description: "Fresh Tomatoes", quantity: 500, rate: 45, amount: 22500 },
        { description: "Organic Spinach", quantity: 100, rate: 35, amount: 3500 }
      ],
      taxAmount: 0,
      totalAmount: 26000,
      notes: "Payment completed on delivery"
    },
    {
      id: "INV-002",
      supplierId: "SUP-002",
      supplierName: "Fresh Fruits Cooperative",
      poId: "PO-002",
      invoiceNumber: "FF-2024-012",
      invoiceDate: "2024-01-21",
      dueDate: "2024-02-05",
      amount: 36000,
      paidAmount: 20000,
      paymentStatus: "partial",
      paymentMethod: "card",
      paymentDate: "2024-01-21",
      items: [
        { description: "Fresh Bananas", quantity: 200, rate: 60, amount: 12000 },
        { description: "Oranges", quantity: 300, rate: 80, amount: 24000 }
      ],
      taxAmount: 0,
      totalAmount: 36000,
      notes: "Partial payment received, balance pending"
    },
    {
      id: "INV-003",
      supplierId: "SUP-003", 
      supplierName: "Spice Gardens Limited",
      poId: "PO-003",
      invoiceNumber: "SG-2024-008",
      invoiceDate: "2024-01-25",
      dueDate: "2024-02-25",
      amount: 11000,
      paidAmount: 0,
      paymentStatus: "pending",
      items: [
        { description: "Coriander Seeds", quantity: 50, rate: 120, amount: 6000 },
        { description: "Turmeric Powder", quantity: 25, rate: 200, amount: 5000 }
      ],
      taxAmount: 0,
      totalAmount: 11000
    },
    {
      id: "INV-004",
      supplierId: "SUP-001",
      supplierName: "Green Valley Organic Farm", 
      poId: "PO-004",
      invoiceNumber: "GV-2024-002",
      invoiceDate: "2024-01-10",
      dueDate: "2024-01-25",
      amount: 15000,
      paidAmount: 0,
      paymentStatus: "overdue",
      items: [
        { description: "Organic Carrots", quantity: 300, rate: 50, amount: 15000 }
      ],
      taxAmount: 0,
      totalAmount: 15000,
      notes: "Payment overdue - follow up required"
    }
  ]);

  const [selectedRecord, setSelectedRecord] = useState<BillingRecord | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentMethodFilter, setPaymentMethodFilter] = useState("all");

  const getPaymentStatusColor = (status: string) => {
    const colors = {
      paid: "bg-green-500/10 text-green-500 border-green-200",
      partial: "bg-yellow-500/10 text-yellow-500 border-yellow-200",
      pending: "bg-blue-500/10 text-blue-500 border-blue-200",
      overdue: "bg-red-500/10 text-red-500 border-red-200"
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

  const handleDownloadInvoice = (record: BillingRecord) => {
    const invoiceContent = `
PROMODE AGRO FARMS
Invoice: ${record.invoiceNumber}
=====================================

Bill To: ${record.supplierName}
Purchase Order: ${record.poId}
Invoice Date: ${record.invoiceDate}
Due Date: ${record.dueDate}

ITEMS:
======
${record.items.map((item, index) => `
${index + 1}. ${item.description}
   Quantity: ${item.quantity}
   Rate: ₹${item.rate}
   Amount: ₹${item.amount.toLocaleString()}
`).join('')}

Subtotal: ₹${record.amount.toLocaleString()}
Tax: ₹${record.taxAmount.toLocaleString()}
TOTAL AMOUNT: ₹${record.totalAmount.toLocaleString()}

PAYMENT DETAILS:
===============
Status: ${record.paymentStatus.toUpperCase()}
Paid Amount: ₹${record.paidAmount.toLocaleString()}
Balance: ₹${(record.totalAmount - record.paidAmount).toLocaleString()}
${record.paymentMethod ? `Payment Method: ${record.paymentMethod.toUpperCase()}` : ''}
${record.paymentDate ? `Payment Date: ${record.paymentDate}` : ''}

${record.notes ? `Notes: ${record.notes}` : ''}

Generated on: ${new Date().toLocaleString()}
    `;

    const blob = new Blob([invoiceContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${record.invoiceNumber}-invoice.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: "Success",
      description: "Invoice downloaded successfully",
    });
  };

  const filteredRecords = billingRecords.filter(record => {
    const matchesSearch = record.supplierName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.poId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || record.paymentStatus === statusFilter;
    const matchesPaymentMethod = paymentMethodFilter === "all" || record.paymentMethod === paymentMethodFilter;
    
    return matchesSearch && matchesStatus && matchesPaymentMethod;
  });

  const totalAmount = filteredRecords.reduce((sum, record) => sum + record.totalAmount, 0);
  const totalPaid = filteredRecords.reduce((sum, record) => sum + record.paidAmount, 0);
  const totalPending = totalAmount - totalPaid;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="glass-card hover-glow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Billed
                </p>
                <p className="text-2xl font-bold text-primary">₹{totalAmount.toLocaleString()}</p>
              </div>
              <div className="p-3 rounded-lg bg-primary/10">
                <Receipt className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card hover-glow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Paid
                </p>
                <p className="text-2xl font-bold text-green-500">₹{totalPaid.toLocaleString()}</p>
              </div>
              <div className="p-3 rounded-lg bg-green-500/10">
                <CheckCircle className="h-6 w-6 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card hover-glow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Pending
                </p>
                <p className="text-2xl font-bold text-orange-500">₹{totalPending.toLocaleString()}</p>
              </div>
              <div className="p-3 rounded-lg bg-orange-500/10">
                <Clock className="h-6 w-6 text-orange-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card hover-glow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Overdue
                </p>
                <p className="text-2xl font-bold text-red-500">{billingRecords.filter(r => r.paymentStatus === 'overdue').length}</p>
              </div>
              <div className="p-3 rounded-lg bg-red-500/10">
                <AlertTriangle className="h-6 w-6 text-red-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Receipt className="h-5 w-5 text-primary" />
                Billing & Invoices
              </CardTitle>
              <CardDescription>
                Track supplier bills, invoices, and payment records
              </CardDescription>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Export Report
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <div>
              <Input
                placeholder="Search invoices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Payment Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="partial">Partial</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Select value={paymentMethodFilter} onValueChange={setPaymentMethodFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Payment Method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Methods</SelectItem>
                  <SelectItem value="card">Card</SelectItem>
                  <SelectItem value="upi">UPI</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Billing Records */}
          <div className="space-y-4">
            {filteredRecords.map((record) => (
              <Card key={record.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="font-mono text-xs">
                        {record.invoiceNumber}
                      </Badge>
                      <Badge variant="outline" className="font-mono text-xs">
                        {record.poId}
                      </Badge>
                      <Badge className={getPaymentStatusColor(record.paymentStatus)}>
                        {record.paymentStatus}
                      </Badge>
                      {record.paymentMethod && (
                        <Badge variant="outline" className="flex items-center gap-1">
                          {getPaymentMethodIcon(record.paymentMethod)}
                          {record.paymentMethod.toUpperCase()}
                        </Badge>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-xl">₹{record.totalAmount.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">
                        Paid: ₹{record.paidAmount.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="font-semibold text-lg">{record.supplierName}</h4>
                      <p className="text-sm text-muted-foreground">
                        Invoice Date: {record.invoiceDate}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Due Date: {record.dueDate}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm"><strong>Items:</strong> {record.items.length}</p>
                      {record.paymentDate && (
                        <p className="text-sm"><strong>Paid on:</strong> {record.paymentDate}</p>
                      )}
                      {record.totalAmount > record.paidAmount && (
                        <p className="text-sm text-red-500">
                          <strong>Balance:</strong> ₹{(record.totalAmount - record.paidAmount).toLocaleString()}
                        </p>
                      )}
                    </div>
                  </div>

                  {record.notes && (
                    <div className="mb-4 p-2 bg-muted/30 rounded text-sm">
                      <strong>Notes:</strong> {record.notes}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setSelectedRecord(record)}
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleDownloadInvoice(record)}
                    >
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </Button>
                    {record.paymentStatus === "overdue" && (
                      <Button size="sm" variant="destructive">
                        Follow Up
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Invoice Details Dialog */}
      <Dialog open={!!selectedRecord} onOpenChange={(open) => !open && setSelectedRecord(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Invoice Details - {selectedRecord?.invoiceNumber}</DialogTitle>
            <DialogDescription>
              Complete invoice information and payment details
            </DialogDescription>
          </DialogHeader>
          {selectedRecord && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p><strong>Supplier:</strong> {selectedRecord.supplierName}</p>
                  <p><strong>Purchase Order:</strong> {selectedRecord.poId}</p>
                  <p><strong>Invoice Date:</strong> {selectedRecord.invoiceDate}</p>
                  <p><strong>Due Date:</strong> {selectedRecord.dueDate}</p>
                </div>
                <div>
                  <p><strong>Status:</strong> <Badge className={getPaymentStatusColor(selectedRecord.paymentStatus)}>{selectedRecord.paymentStatus}</Badge></p>
                  {selectedRecord.paymentMethod && (
                    <p><strong>Payment Method:</strong> {selectedRecord.paymentMethod.toUpperCase()}</p>
                  )}
                  {selectedRecord.paymentDate && (
                    <p><strong>Payment Date:</strong> {selectedRecord.paymentDate}</p>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Invoice Items</h4>
                <div className="space-y-2">
                  {selectedRecord.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                      <div>
                        <span className="font-medium">{item.description}</span>
                        <span className="text-sm text-muted-foreground ml-2">
                          ({item.quantity} × ₹{item.rate})
                        </span>
                      </div>
                      <span className="font-semibold">₹{item.amount.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 mt-4 pt-2 border-t">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>₹{selectedRecord.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax:</span>
                    <span>₹{selectedRecord.taxAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center font-bold text-lg">
                    <span>Total Amount:</span>
                    <span>₹{selectedRecord.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Paid Amount:</span>
                    <span>₹{selectedRecord.paidAmount.toLocaleString()}</span>
                  </div>
                  {selectedRecord.totalAmount > selectedRecord.paidAmount && (
                    <div className="flex justify-between text-red-600 font-medium">
                      <span>Balance Due:</span>
                      <span>₹{(selectedRecord.totalAmount - selectedRecord.paidAmount).toLocaleString()}</span>
                    </div>
                  )}
                </div>
              </div>

              {selectedRecord.notes && (
                <div>
                  <h4 className="font-medium mb-2">Notes</h4>
                  <p className="text-sm text-muted-foreground">{selectedRecord.notes}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};