import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, Users, Shield } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const AuthLayout = () => {
  const [activeTab, setActiveTab] = useState("admin");
  const navigate = useNavigate();

  const handleLogin = (role: string) => {
    // Mock login - redirect to appropriate dashboard
    if (role === "admin") {
      navigate("/admin/dashboard");
    } else {
      navigate("/dealer/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo and Header */}
        <div className="text-center text-white space-y-2">
          <Building2 className="h-12 w-12 mx-auto" />
          <h1 className="text-3xl font-bold">DealerHub</h1>
          <p className="text-primary-light">Professional Dealer Management Portal</p>
        </div>

        {/* Login Form */}
        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <CardTitle>Welcome Back</CardTitle>
            <CardDescription>
              Sign in to your account to continue
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="admin" className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Admin
                </TabsTrigger>
                <TabsTrigger value="dealer" className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Dealer
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="admin" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="admin-email">Email</Label>
                  <Input
                    id="admin-email"
                    type="email"
                    placeholder="admin@company.com"
                    defaultValue="admin@dealerhub.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-password">Password</Label>
                  <Input
                    id="admin-password"
                    type="password"
                    placeholder="••••••••"
                    defaultValue="admin123"
                  />
                </div>
                <Button 
                  className="w-full bg-gradient-primary"
                  onClick={() => handleLogin("admin")}
                >
                  Sign in as Admin
                </Button>
              </TabsContent>
              
              <TabsContent value="dealer" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="dealer-email">Email</Label>
                  <Input
                    id="dealer-email"
                    type="email"
                    placeholder="dealer@company.com"
                    defaultValue="rajesh@metroelectronics.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dealer-password">Password</Label>
                  <Input
                    id="dealer-password"
                    type="password"
                    placeholder="••••••••"
                    defaultValue="dealer123"
                  />
                </div>
                <Button 
                  className="w-full bg-gradient-primary"
                  onClick={() => handleLogin("dealer")}
                >
                  Sign in as Dealer
                </Button>
              </TabsContent>
            </Tabs>

            <div className="mt-6 text-center text-sm text-muted-foreground">
              <p>Demo Credentials:</p>
              <p>Admin: admin@dealerhub.com / admin123</p>
              <p>Dealer: rajesh@metroelectronics.com / dealer123</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};