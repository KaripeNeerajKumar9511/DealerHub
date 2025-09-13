import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal,
  Edit,
  Trash2,
  Eye
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { mockDealers } from "@/data/mockData";
import { useState } from "react";
import { AddDealerForm } from "./AddDealerForm";

export const DealersManagement = () => {
  const [showAddDealer, setShowAddDealer] = useState(false);
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-success text-success-foreground">Active</Badge>;
      case 'Inactive':
        return <Badge variant="secondary">Inactive</Badge>;
      case 'Suspended':
        return <Badge variant="destructive">Suspended</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dealers Management</h1>
          <p className="text-muted-foreground">Manage your dealer network and onboard new partners</p>
        </div>
        <Dialog open={showAddDealer} onOpenChange={setShowAddDealer}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add New Dealer
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Dealer</DialogTitle>
              <DialogDescription>
                Create a new dealer account with complete business details
              </DialogDescription>
            </DialogHeader>
            <AddDealerForm onClose={() => setShowAddDealer(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Search & Filter</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Search dealers by name, email, or territory..."
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Dealers Table */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>All Dealers ({mockDealers.length})</CardTitle>
          <CardDescription>Complete list of dealers in your network</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Dealer Info</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Territory</TableHead>
                <TableHead>Sales Performance</TableHead>
                <TableHead>Credit Status</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockDealers.map((dealer) => (
                <TableRow key={dealer.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{dealer.name}</p>
                      <p className="text-sm text-muted-foreground">{dealer.contactPerson}</p>
                      <p className="text-xs text-muted-foreground">{dealer.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{dealer.type}</Badge>
                  </TableCell>
                  <TableCell>{dealer.territory}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>₹{(dealer.salesAchieved / 100000).toFixed(1)}L</span>
                        <span className="text-muted-foreground">
                          / ₹{(dealer.salesTarget / 100000).toFixed(1)}L
                        </span>
                      </div>
                      <Progress 
                        value={(dealer.salesAchieved / dealer.salesTarget) * 100} 
                        className="h-2"
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <p>₹{(dealer.currentOutstanding / 100000).toFixed(1)}L outstanding</p>
                      <p className="text-muted-foreground">
                        Limit: ₹{(dealer.creditLimit / 100000).toFixed(1)}L
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(dealer.status)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit Dealer
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Remove Dealer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};