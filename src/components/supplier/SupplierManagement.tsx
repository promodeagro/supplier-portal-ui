import { useState } from "react";
import { Plus, Edit, Trash2, Users, MapPin, Phone, Mail, Star } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  category: string;
  rating: number;
  totalOrders: number;
  totalValue: number;
  status: "active" | "inactive" | "pending";
  lastOrder: string;
  paymentTerms: string;
}

export const SupplierManagement = () => {
  const { toast } = useToast();
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: "SUP-001",
      name: "Green Valley Organic Farm",
      contactPerson: "Ravi Kumar",
      phone: "+91 98765 43210",
      email: "ravi@greenvalley.com",
      address: "Village Mokhra, Dist. Medak, Telangana - 502301",
      category: "Organic Vegetables",
      rating: 4.8,
      totalOrders: 45,
      totalValue: 675000,
      status: "active",
      lastOrder: "2024-01-20",
      paymentTerms: "Net 30"
    },
    {
      id: "SUP-002", 
      name: "Fresh Fruits Cooperative",
      contactPerson: "Sunita Reddy",
      phone: "+91 87654 32109",
      email: "sunita@freshfruits.co.in",
      address: "Fruit Market, Kothapet, Hyderabad - 500035",
      category: "Seasonal Fruits",
      rating: 4.6,
      totalOrders: 32,
      totalValue: 428000,
      status: "active",
      lastOrder: "2024-01-18",
      paymentTerms: "Net 15"
    },
    {
      id: "SUP-003",
      name: "Spice Gardens Limited", 
      contactPerson: "Mohammed Ali",
      phone: "+91 76543 21098",
      email: "mohammed@spicegardens.com",
      address: "Industrial Area, Patancheru, Telangana - 502319",
      category: "Herbs & Spices",
      rating: 4.2,
      totalOrders: 18,
      totalValue: 156000,
      status: "pending",
      lastOrder: "2024-01-15",
      paymentTerms: "Net 45"
    }
  ]);

  const [isAddSupplierOpen, setIsAddSupplierOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [supplierForm, setSupplierForm] = useState({
    name: "",
    contactPerson: "",
    phone: "",
    email: "",
    address: "",
    category: "",
    paymentTerms: "",
  });

  const categories = [
    "Organic Vegetables",
    "Seasonal Fruits", 
    "Herbs & Spices",
    "Leafy Greens",
    "Root Vegetables",
    "Grains & Pulses"
  ];

  const paymentTermsOptions = [
    "Net 15",
    "Net 30", 
    "Net 45",
    "Cash on Delivery",
    "Advance Payment"
  ];

  const handleAddSupplier = () => {
    if (!supplierForm.name || !supplierForm.contactPerson || !supplierForm.phone) {
      toast({
        title: "Error",
        description: "Please fill all required fields",
        variant: "destructive",
      });
      return;
    }

    const newSupplier: Supplier = {
      id: `SUP-${String(suppliers.length + 1).padStart(3, '0')}`,
      name: supplierForm.name,
      contactPerson: supplierForm.contactPerson,
      phone: supplierForm.phone,
      email: supplierForm.email,
      address: supplierForm.address,
      category: supplierForm.category,
      rating: 0,
      totalOrders: 0,
      totalValue: 0,
      status: "pending",
      lastOrder: "-",
      paymentTerms: supplierForm.paymentTerms
    };

    setSuppliers([...suppliers, newSupplier]);
    resetForm();
    setIsAddSupplierOpen(false);
    
    toast({
      title: "Success",
      description: "Supplier added successfully",
    });
  };

  const handleEditSupplier = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setSupplierForm({
      name: supplier.name,
      contactPerson: supplier.contactPerson,
      phone: supplier.phone,
      email: supplier.email,
      address: supplier.address,
      category: supplier.category,
      paymentTerms: supplier.paymentTerms
    });
  };

  const handleUpdateSupplier = () => {
    if (!editingSupplier) return;

    setSuppliers(suppliers.map(sup => 
      sup.id === editingSupplier.id 
        ? { 
            ...sup, 
            name: supplierForm.name,
            contactPerson: supplierForm.contactPerson,
            phone: supplierForm.phone,
            email: supplierForm.email,
            address: supplierForm.address,
            category: supplierForm.category,
            paymentTerms: supplierForm.paymentTerms
          }
        : sup
    ));

    resetForm();
    setEditingSupplier(null);
    
    toast({
      title: "Success",
      description: "Supplier updated successfully",
    });
  };

  const handleDeleteSupplier = (supplierId: string) => {
    setSuppliers(suppliers.filter(sup => sup.id !== supplierId));
    toast({
      title: "Success",
      description: "Supplier removed successfully",
    });
  };

  const toggleSupplierStatus = (supplierId: string) => {
    setSuppliers(suppliers.map(sup =>
      sup.id === supplierId 
        ? { 
            ...sup, 
            status: sup.status === 'active' ? 'inactive' : 'active' as const
          } 
        : sup
    ));
  };

  const resetForm = () => {
    setSupplierForm({
      name: "",
      contactPerson: "",
      phone: "",
      email: "",
      address: "",
      category: "",
      paymentTerms: "",
    });
  };

  const getStatusColor = (status: string) => {
    const colors = {
      active: "bg-green-500/10 text-green-500 border-green-200",
      inactive: "bg-red-500/10 text-red-500 border-red-200",
      pending: "bg-yellow-500/10 text-yellow-500 border-yellow-200"
    };
    return colors[status as keyof typeof colors];
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      <Card className="glass-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Supplier Management
              </CardTitle>
              <CardDescription>
                Manage supplier relationships and vendor information
              </CardDescription>
            </div>
            
            <Dialog open={isAddSupplierOpen} onOpenChange={setIsAddSupplierOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-primary hover:bg-gradient-primary/90">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Supplier
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Add New Supplier</DialogTitle>
                  <DialogDescription>
                    Register a new supplier for procurement
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Supplier Name *</label>
                      <Input
                        placeholder="Company/Farm name"
                        value={supplierForm.name}
                        onChange={(e) => setSupplierForm({ ...supplierForm, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Contact Person *</label>
                      <Input
                        placeholder="Contact person name"
                        value={supplierForm.contactPerson}
                        onChange={(e) => setSupplierForm({ ...supplierForm, contactPerson: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Phone *</label>
                      <Input
                        placeholder="+91 XXXXX XXXXX"
                        value={supplierForm.phone}
                        onChange={(e) => setSupplierForm({ ...supplierForm, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Email</label>
                      <Input
                        placeholder="email@example.com"
                        value={supplierForm.email}
                        onChange={(e) => setSupplierForm({ ...supplierForm, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Address</label>
                    <Textarea
                      placeholder="Complete address"
                      value={supplierForm.address}
                      onChange={(e) => setSupplierForm({ ...supplierForm, address: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Category</label>
                      <Select value={supplierForm.category} onValueChange={(value) => setSupplierForm({ ...supplierForm, category: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Payment Terms</label>
                      <Select value={supplierForm.paymentTerms} onValueChange={(value) => setSupplierForm({ ...supplierForm, paymentTerms: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select terms" />
                        </SelectTrigger>
                        <SelectContent>
                          {paymentTermsOptions.map((term) => (
                            <SelectItem key={term} value={term}>
                              {term}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleAddSupplier} className="flex-1">
                    Add Supplier
                  </Button>
                  <Button variant="outline" onClick={() => setIsAddSupplierOpen(false)}>
                    Cancel
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {suppliers.map((supplier) => (
              <Card key={supplier.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-lg">{supplier.name}</h3>
                      <p className="text-sm text-muted-foreground">{supplier.contactPerson}</p>
                    </div>
                    <Badge className={getStatusColor(supplier.status)}>
                      {supplier.status}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{supplier.phone}</span>
                    </div>
                    {supplier.email && (
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span>{supplier.email}</span>
                      </div>
                    )}
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <span className="line-clamp-2">{supplier.address}</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">Rating:</span>
                      <div className="flex gap-1">
                        {getRatingStars(supplier.rating)}
                      </div>
                      <span className="text-sm text-muted-foreground">({supplier.rating})</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {supplier.category}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Orders:</span>
                      <span className="font-medium ml-1">{supplier.totalOrders}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Value:</span>
                      <span className="font-medium ml-1">₹{(supplier.totalValue / 1000).toFixed(0)}K</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Terms:</span>
                      <span className="font-medium ml-1">{supplier.paymentTerms}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Last Order:</span>
                      <span className="font-medium ml-1">{supplier.lastOrder}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleEditSupplier(supplier)}
                    >
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => toggleSupplierStatus(supplier.id)}
                    >
                      {supplier.status === 'active' ? 'Deactivate' : 'Activate'}
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleDeleteSupplier(supplier.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Edit Supplier Dialog */}
      <Dialog open={!!editingSupplier} onOpenChange={(open) => !open && setEditingSupplier(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Supplier</DialogTitle>
            <DialogDescription>
              Update supplier information
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Supplier Name *</label>
                <Input
                  placeholder="Company/Farm name"
                  value={supplierForm.name}
                  onChange={(e) => setSupplierForm({ ...supplierForm, name: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Contact Person *</label>
                <Input
                  placeholder="Contact person name"
                  value={supplierForm.contactPerson}
                  onChange={(e) => setSupplierForm({ ...supplierForm, contactPerson: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Phone *</label>
                <Input
                  placeholder="+91 XXXXX XXXXX"
                  value={supplierForm.phone}
                  onChange={(e) => setSupplierForm({ ...supplierForm, phone: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Email</label>
                <Input
                  placeholder="email@example.com"
                  value={supplierForm.email}
                  onChange={(e) => setSupplierForm({ ...supplierForm, email: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Address</label>
              <Textarea
                placeholder="Complete address"
                value={supplierForm.address}
                onChange={(e) => setSupplierForm({ ...supplierForm, address: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <Select value={supplierForm.category} onValueChange={(value) => setSupplierForm({ ...supplierForm, category: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Payment Terms</label>
                <Select value={supplierForm.paymentTerms} onValueChange={(value) => setSupplierForm({ ...supplierForm, paymentTerms: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select terms" />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentTermsOptions.map((term) => (
                      <SelectItem key={term} value={term}>
                        {term}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleUpdateSupplier} className="flex-1">
              Update Supplier
            </Button>
            <Button variant="outline" onClick={() => setEditingSupplier(null)}>
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};