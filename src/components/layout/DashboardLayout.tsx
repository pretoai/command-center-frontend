
import React from 'react';
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { BarChart3, Settings, Database, Calendar, FileSpreadsheet, LineChart, Building2, HardDrive } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { AvatarImage } from "@/components/ui/avatar";
import { AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "@/components/layout/Header";

type NavItem = {
  title: string;
  icon: React.ElementType;
  path: string;
  badge?: string;
};

const navItems: NavItem[] = [
  { title: "Dashboard", icon: BarChart3, path: "/" },
  { title: "Data Sources", icon: Database, path: "/data-sources" },
  { title: "Collection Jobs", icon: Calendar, path: "/collection-jobs" },
  { title: "Data Validation", icon: FileSpreadsheet, path: "/data-validation" },
  { title: "Metric Configuration", icon: LineChart, path: "/metrics" },
  { title: "City Management", icon: Building2, path: "/cities" },
  { title: "Data Explorer", icon: HardDrive, path: "/data-explorer" },
  { title: "System Settings", icon: Settings, path: "/settings" }
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar className="border-r border-border">
          <SidebarHeader className="flex h-14 items-center border-b px-4">
            <div className="flex items-center gap-2">
              <div className="rounded-md bg-primary p-1">
                <div className="h-6 w-6 text-white font-bold flex items-center justify-center">P</div>
              </div>
              <span className="text-xl font-semibold">Preto Admin</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    isActive={location.pathname === item.path}
                    onClick={() => navigate(item.path)}
                    tooltip={item.title}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.title}</span>
                    {item.badge && (
                      <Badge className="ml-auto bg-primary text-xs">{item.badge}</Badge>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="border-t p-4">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="User" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium">Admin User</span>
                <span className="text-xs text-muted-foreground">admin@preto.ai</span>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="flex flex-col">
          <Header />
          <main className="flex-1 overflow-auto p-4 md:p-6">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
};

export default DashboardLayout;
