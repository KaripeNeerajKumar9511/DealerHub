import { useState } from "react";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  FileText, 
  TrendingUp, 
  Gift,
  LogOut,
  Building2,
  Receipt
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";

const dealerMenuItems = [
  { title: "Dealer Details", url: "/dealer/details", icon: Building2 },
  { title: "Dashboard", url: "/dealer/dashboard", icon: LayoutDashboard },
  { title: "Product Catalogue", url: "/dealer/catalog", icon: Package },
  { title: "My Orders", url: "/dealer/orders", icon: ShoppingCart },
  { title: "Invoices", url: "/dealer/invoices", icon: FileText },
  { title: "Statement of Accounts", url: "/dealer/statement", icon: Receipt },
  { title: "Performance", url: "/dealer/performance", icon: TrendingUp },
  { title: "Promotions", url: "/dealer/promotions", icon: Gift },
];

export function DealerSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const collapsed = state === "collapsed";

  const isActive = (path: string) => currentPath === path;
  const getNavCls = ({ isActive }: { isActive: boolean }) =>
    isActive 
      ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" 
      : "hover:bg-sidebar-accent/50 text-sidebar-foreground";

  return (
    <Sidebar
      className={collapsed ? "w-14" : "w-64"}
      collapsible="icon"
    >
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <Building2 className="h-8 w-8 text-sidebar-primary" />
          {!collapsed && (
            <div>
              <h2 className="text-lg font-bold text-sidebar-foreground">DealerHub</h2>
              <p className="text-xs text-sidebar-foreground/70">Dealer Portal</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>My Business</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {dealerMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavCls}>
                      <item.icon className="h-5 w-5" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <SidebarMenuButton asChild>
          <NavLink to="/" className="flex items-center gap-2 text-sidebar-foreground hover:bg-sidebar-accent/50 p-2 rounded">
            <LogOut className="h-5 w-5" />
            {!collapsed && <span>Logout</span>}
          </NavLink>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}