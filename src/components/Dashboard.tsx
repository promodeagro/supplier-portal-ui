import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  FileText, 
  Receipt, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  IndianRupee
} from "lucide-react";
import { Link } from "react-router-dom";

export function Dashboard() {
  const stats = [
    {
      title: "Total Suppliers",
      value: "24",
      change: "+2 this month",
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10"
    },
    {
      title: "Active Orders",
      value: "12",
      change: "+3 this week",
      icon: FileText,
      color: "text-green-500",
      bgColor: "bg-green-500/10"
    },
    {
      title: "Pending Payments",
      value: "₹2.4L",
      change: "-₹50K from last month",
      icon: Receipt,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10"
    },
    {
      title: "Monthly Revenue",
      value: "₹8.7L",
      change: "+12% from last month",
      icon: TrendingUp,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10"
    }
  ];

  const recentOrders = [
    {
      id: "PO-001",
      supplier: "Green Valley Organic Farm",
      amount: "₹26,000",
      status: "delivered",
      date: "2024-01-22"
    },
    {
      id: "PO-002",
      supplier: "Fresh Fruits Cooperative",
      amount: "₹36,000",
      status: "confirmed",
      date: "2024-01-21"
    },
    {
      id: "PO-003",
      supplier: "Spice Gardens Limited",
      amount: "₹11,000",
      status: "sent",
      date: "2024-01-20"
    }
  ];

  const pendingPayments = [
    {
      id: "INV-002",
      supplier: "Fresh Fruits Cooperative",
      amount: "₹16,000",
      dueDate: "2024-02-05",
      status: "partial"
    },
    {
      id: "INV-003",
      supplier: "Spice Gardens Limited",
      amount: "₹11,000",
      dueDate: "2024-02-25",
      status: "pending"
    },
    {
      id: "INV-004",
      supplier: "Green Valley Organic Farm",
      amount: "₹15,000",
      dueDate: "2024-01-25",
      status: "overdue"
    }
  ];

  const getStatusColor = (status: string) => {
    const colors = {
      delivered: "bg-green-500/10 text-green-500 border-green-200",
      confirmed: "bg-yellow-500/10 text-yellow-500 border-yellow-200",
      sent: "bg-blue-500/10 text-blue-500 border-blue-200",
      partial: "bg-yellow-500/10 text-yellow-500 border-yellow-200",
      pending: "bg-blue-500/10 text-blue-500 border-blue-200",
      overdue: "bg-red-500/10 text-red-500 border-red-200"
    };
    return colors[status as keyof typeof colors];
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="h-3 w-3" />;
      case "confirmed":
        return <Clock className="h-3 w-3" />;
      case "overdue":
        return <AlertTriangle className="h-3 w-3" />;
      default:
        return <Clock className="h-3 w-3" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display font-bold text-gradient-primary">
          Dashboard
        </h1>
        <p className="text-muted-foreground mt-2">
          Welcome back! Here's what's happening with your supplier operations.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="glass-card hover-glow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.change}
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Orders */}
        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Recent Orders
                </CardTitle>
                <CardDescription>
                  Latest purchase orders and their status
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link to="/purchase-orders">View All</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div>
                      <p className="font-medium">{order.supplier}</p>
                      <p className="text-sm text-muted-foreground">{order.id} • {order.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{order.amount}</span>
                    <Badge className={`${getStatusColor(order.status)} flex items-center gap-1`}>
                      {getStatusIcon(order.status)}
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Payments */}
        <Card className="glass-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <IndianRupee className="h-5 w-5 text-orange-500" />
                  Pending Payments
                </CardTitle>
                <CardDescription>
                  Outstanding invoices requiring attention
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link to="/billing">View All</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingPayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div>
                      <p className="font-medium">{payment.supplier}</p>
                      <p className="text-sm text-muted-foreground">
                        {payment.id} • Due: {payment.dueDate}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{payment.amount}</span>
                    <Badge className={`${getStatusColor(payment.status)} flex items-center gap-1`}>
                      {getStatusIcon(payment.status)}
                      {payment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common tasks and shortcuts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <Button className="h-auto p-4 flex flex-col items-center gap-2 bg-gradient-primary hover:bg-gradient-primary/90" asChild>
              <Link to="/suppliers">
                <Users className="h-6 w-6" />
                <span>Add New Supplier</span>
              </Link>
            </Button>
            <Button className="h-auto p-4 flex flex-col items-center gap-2 bg-gradient-secondary hover:bg-gradient-secondary/90" asChild>
              <Link to="/purchase-orders">
                <FileText className="h-6 w-6" />
                <span>Create Purchase Order</span>
              </Link>
            </Button>
            <Button className="h-auto p-4 flex flex-col items-center gap-2 bg-gradient-accent hover:bg-gradient-accent/90" asChild>
              <Link to="/billing">
                <Receipt className="h-6 w-6" />
                <span>Record Payment</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
