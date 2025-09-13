import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthLayout } from "./components/AuthLayout";
import { AdminLayout } from "./layouts/AdminLayout";
import { DealerLayout } from "./layouts/DealerLayout";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { DealersManagement } from "./pages/admin/DealersManagement";
import { ProductsManagement } from "./pages/admin/ProductsManagement";
import { OrdersManagement } from "./pages/admin/OrdersManagement";
import { InvoicesManagement } from "./pages/admin/InvoicesManagement";
import { AnalyticsReports } from "./pages/admin/AnalyticsReports";
import { PromotionsManagement } from "./pages/admin/PromotionsManagement";
import { DealerDashboard } from "./pages/dealer/DealerDashboard";
import { DealerDetails } from "./pages/dealer/DealerDetails";
import { ProductsCatalog } from "./pages/dealer/ProductsCatalog";
import { MyOrders } from "./pages/dealer/MyOrders";
import { Invoices } from "./pages/dealer/Invoices";
import { Performance } from "./pages/dealer/Performance";
import { StatementOfAccounts } from "./pages/dealer/StatementOfAccounts";
import { Promotions } from "./pages/dealer/Promotions";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AuthLayout />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="dealers" element={<DealersManagement />} />
            <Route path="products" element={<ProductsManagement />} />
            <Route path="orders" element={<OrdersManagement />} />
            <Route path="invoices" element={<InvoicesManagement />} />
            <Route path="analytics" element={<AnalyticsReports />} />
            <Route path="promotions" element={<PromotionsManagement />} />
          </Route>
          
          {/* Dealer Routes */}
          <Route path="/dealer" element={<DealerLayout />}>
            <Route path="details" element={<DealerDetails />} />
            <Route path="dashboard" element={<DealerDashboard />} />
            <Route path="catalog" element={<ProductsCatalog />} />
            <Route path="orders" element={<MyOrders />} />
            <Route path="invoices" element={<Invoices />} />
            <Route path="statement" element={<StatementOfAccounts />} />
            <Route path="performance" element={<Performance />} />
            <Route path="promotions" element={<Promotions />} />
          </Route>
          
          {/* Catch-all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
