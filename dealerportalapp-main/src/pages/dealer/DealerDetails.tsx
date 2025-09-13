import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Building2,
  User,
  Phone,
  Mail,
  MapPin,
  FileText,
  CreditCard,
  Edit,
  Save,
  X,
  CheckCircle
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

export const DealerDetails = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    // Business Details
    businessName: "Metro Electronics Pvt Ltd",
    businessType: "Retailer",
    legalName: "Metro Electronics Private Limited",
    registrationNumber: "U74140DL2018PTC334567",
    
    // Contact Details
    primaryContactName: "Rajesh Kumar",
    primaryContactEmail: "rajesh@metroelectronics.com",
    primaryContactPhone: "+91 9876543210",
    secondaryContactName: "Priya Sharma",
    secondaryContactEmail: "priya@metroelectronics.com",
    secondaryContactPhone: "+91 9876543211",
    
    // Address Details
    businessAddress: "Shop No. 15, Karol Bagh Market, Karol Bagh, New Delhi",
    city: "New Delhi",
    state: "Delhi",
    pincode: "110005",
    country: "India",
    
    // GST & Tax Details
    gstNumber: "07AABCM1234L1ZV",
    panNumber: "AABCM1234L",
    tanNumber: "DELM12345F",
    gstRegistrationType: "Regular",
    taxExempted: false,
    
    // Banking Details
    bankName: "State Bank of India",
    accountNumber: "12345678901",
    ifscCode: "SBIN0001234",
    accountHolderName: "Metro Electronics Pvt Ltd",
    
    // Business Details
    yearsInBusiness: "6",
    annualTurnover: "25000000",
    businessCategory: "Electronics Retail",
    creditLimit: "500000",
    paymentTerms: "30",
    
    // Additional Details
    website: "https://www.metroelectronics.com",
    establishedYear: "2018",
    employeeCount: "15",
    notes: "Established electronics retailer with strong market presence in Delhi NCR region."
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // Mock save operation
    setTimeout(() => {
      toast({
        title: "Details Updated Successfully!",
        description: "Your dealer information has been updated.",
      });
      setIsEditing(false);
    }, 1000);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form data to original values (in real app, fetch from server)
  };

  const businessTypes = [
    "Retailer",
    "Distributor", 
    "Wholesaler",
    "E-commerce",
    "Corporate Reseller",
    "Franchise"
  ];

  const gstRegistrationTypes = [
    "Regular",
    "Composition",
    "Casual Taxable Person",
    "Non-Resident Taxable Person",
    "Input Service Distributor",
    "Exempt"
  ];

  const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
    "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
    "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
    "Delhi", "Jammu and Kashmir", "Ladakh", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
    "Lakshadweep", "Puducherry"
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dealer Details</h1>
          <p className="text-muted-foreground">Manage your business information and account details</p>
        </div>
        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)} className="bg-gradient-primary">
            <Edit className="h-4 w-4 mr-2" />
            Edit Details
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleCancel}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-gradient-primary">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        )}
      </div>

      {/* Account Status Card */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-success" />
            Account Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-success/10 rounded-lg">
              <Badge className="bg-success">Active</Badge>
              <p className="text-sm text-muted-foreground mt-2">Account Status</p>
            </div>
            <div className="text-center p-4 bg-primary/10 rounded-lg">
              <Badge variant="outline" className="text-primary border-primary">Verified</Badge>
              <p className="text-sm text-muted-foreground mt-2">GST Verification</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Badge variant="outline" className="text-blue-600 border-blue-200">₹5.0L Available</Badge>
              <p className="text-sm text-muted-foreground mt-2">Credit Limit</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Badge variant="outline" className="text-blue-600 border-blue-200">30 Days</Badge>
              <p className="text-sm text-muted-foreground mt-2">Payment Terms</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Business Information */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Business Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="businessName">Business Name</Label>
              <Input
                id="businessName"
                value={formData.businessName}
                onChange={(e) => handleInputChange("businessName", e.target.value)}
                disabled={!isEditing}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="businessType">Business Type</Label>
              {isEditing ? (
                <Select value={formData.businessType} onValueChange={(value) => handleInputChange("businessType", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-background border shadow-lg z-50">
                    {businessTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input value={formData.businessType} disabled />
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="legalName">Legal Name</Label>
              <Input
                id="legalName"
                value={formData.legalName}
                onChange={(e) => handleInputChange("legalName", e.target.value)}
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="registrationNumber">Registration Number</Label>
              <Input
                id="registrationNumber"
                value={formData.registrationNumber}
                onChange={(e) => handleInputChange("registrationNumber", e.target.value)}
                disabled={!isEditing}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="establishedYear">Established Year</Label>
                <Input
                  id="establishedYear"
                  value={formData.establishedYear}
                  onChange={(e) => handleInputChange("establishedYear", e.target.value)}
                  disabled={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="employeeCount">Employee Count</Label>
                <Input
                  id="employeeCount"
                  value={formData.employeeCount}
                  onChange={(e) => handleInputChange("employeeCount", e.target.value)}
                  disabled={!isEditing}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="primaryContactName">Primary Contact Name</Label>
              <Input
                id="primaryContactName"
                value={formData.primaryContactName}
                onChange={(e) => handleInputChange("primaryContactName", e.target.value)}
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="primaryContactEmail">Primary Email</Label>
              <Input
                id="primaryContactEmail"
                value={formData.primaryContactEmail}
                onChange={(e) => handleInputChange("primaryContactEmail", e.target.value)}
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="primaryContactPhone">Primary Phone</Label>
              <Input
                id="primaryContactPhone"
                value={formData.primaryContactPhone}
                onChange={(e) => handleInputChange("primaryContactPhone", e.target.value)}
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="secondaryContactName">Secondary Contact Name</Label>
              <Input
                id="secondaryContactName"
                value={formData.secondaryContactName}
                onChange={(e) => handleInputChange("secondaryContactName", e.target.value)}
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                value={formData.website}
                onChange={(e) => handleInputChange("website", e.target.value)}
                disabled={!isEditing}
              />
            </div>
          </CardContent>
        </Card>

        {/* Address Information */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Address Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="businessAddress">Business Address</Label>
              <Textarea
                id="businessAddress"
                value={formData.businessAddress}
                onChange={(e) => handleInputChange("businessAddress", e.target.value)}
                disabled={!isEditing}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  disabled={!isEditing}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pincode">PIN Code</Label>
                <Input
                  id="pincode"
                  value={formData.pincode}
                  onChange={(e) => handleInputChange("pincode", e.target.value)}
                  disabled={!isEditing}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              {isEditing ? (
                <Select value={formData.state} onValueChange={(value) => handleInputChange("state", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-background border shadow-lg z-50 max-h-60 overflow-y-auto">
                    {states.map(state => (
                      <SelectItem key={state} value={state}>{state}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input value={formData.state} disabled />
              )}
            </div>
          </CardContent>
        </Card>

        {/* GST & Tax Information */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              GST & Tax Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="gstNumber">GST Number</Label>
              <Input
                id="gstNumber"
                value={formData.gstNumber}
                onChange={(e) => handleInputChange("gstNumber", e.target.value)}
                disabled={!isEditing}
                maxLength={15}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gstRegistrationType">GST Registration Type</Label>
              {isEditing ? (
                <Select value={formData.gstRegistrationType} onValueChange={(value) => handleInputChange("gstRegistrationType", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-background border shadow-lg z-50">
                    {gstRegistrationTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input value={formData.gstRegistrationType} disabled />
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="panNumber">PAN Number</Label>
              <Input
                id="panNumber"
                value={formData.panNumber}
                onChange={(e) => handleInputChange("panNumber", e.target.value.toUpperCase())}
                disabled={!isEditing}
                maxLength={10}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tanNumber">TAN Number</Label>
              <Input
                id="tanNumber"
                value={formData.tanNumber}
                onChange={(e) => handleInputChange("tanNumber", e.target.value.toUpperCase())}
                disabled={!isEditing}
                maxLength={10}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="taxExempted"
                checked={formData.taxExempted}
                onCheckedChange={(checked) => handleInputChange("taxExempted", checked as boolean)}
                disabled={!isEditing}
              />
              <Label htmlFor="taxExempted">Tax Exempted Entity</Label>
            </div>
          </CardContent>
        </Card>

        {/* Banking Information */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Banking Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="bankName">Bank Name</Label>
              <Input
                id="bankName"
                value={formData.bankName}
                onChange={(e) => handleInputChange("bankName", e.target.value)}
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="accountNumber">Account Number</Label>
              <Input
                id="accountNumber"
                value={formData.accountNumber}
                onChange={(e) => handleInputChange("accountNumber", e.target.value)}
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ifscCode">IFSC Code</Label>
              <Input
                id="ifscCode"
                value={formData.ifscCode}
                onChange={(e) => handleInputChange("ifscCode", e.target.value.toUpperCase())}
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="accountHolderName">Account Holder Name</Label>
              <Input
                id="accountHolderName"
                value={formData.accountHolderName}
                onChange={(e) => handleInputChange("accountHolderName", e.target.value)}
                disabled={!isEditing}
              />
            </div>
          </CardContent>
        </Card>

        {/* Business Terms */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Business Terms & Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="annualTurnover">Annual Turnover (₹)</Label>
              <Input
                id="annualTurnover"
                type="number"
                value={formData.annualTurnover}
                onChange={(e) => handleInputChange("annualTurnover", e.target.value)}
                disabled={!isEditing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="creditLimit">Credit Limit (₹)</Label>
              <Input
                id="creditLimit"
                type="number"
                value={formData.creditLimit}
                disabled
                className="bg-muted"
              />
              <p className="text-xs text-muted-foreground">Credit limit is managed by admin</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="paymentTerms">Payment Terms (Days)</Label>
              <Input
                id="paymentTerms"
                value={formData.paymentTerms}
                disabled
                className="bg-muted"
              />
              <p className="text-xs text-muted-foreground">Payment terms are managed by admin</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Additional Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => handleInputChange("notes", e.target.value)}
                disabled={!isEditing}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};