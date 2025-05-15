
import React from 'react';
import { Bell, RefreshCw, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const SystemStatusIndicator = ({ status }: { status: 'healthy' | 'warning' | 'critical' }) => {
  const statusColors = {
    healthy: 'bg-green-500',
    warning: 'bg-yellow-500',
    critical: 'bg-red-500'
  };

  return (
    <div className="flex items-center gap-2">
      <div className={cn("h-2.5 w-2.5 rounded-full", statusColors[status])} />
      <span className="text-sm font-medium">
        {status === 'healthy' ? 'All Systems Operational' : 
         status === 'warning' ? 'Minor Issues Detected' : 
         'Critical System Alerts'}
      </span>
    </div>
  );
};

const Header = () => {
  const [systemStatus, setSystemStatus] = React.useState<'healthy' | 'warning' | 'critical'>('healthy');

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:px-6">
      <SidebarTrigger />
      
      <div className="flex flex-1 items-center justify-between">
        <SystemStatusIndicator status={systemStatus} />
        
        <div className="flex items-center gap-2">
          <div className="text-sm text-muted-foreground">
            Last updated: {new Date().toLocaleTimeString()}
          </div>
          
          <Button variant="ghost" size="icon" title="Refresh Data">
            <RefreshCw className="h-5 w-5" />
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-white">
                  3
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="max-h-80 overflow-auto">
                {[
                  { title: "Collection Error", description: "Miami data collection failed", type: "error" },
                  { title: "API Quota Warning", description: "Weather API usage at 85%", type: "warning" },
                  { title: "Collection Complete", description: "NYC safety metrics updated", type: "success" },
                ].map((notification, i) => (
                  <DropdownMenuItem key={i} className="flex flex-col items-start p-3">
                    <div className="flex w-full items-center justify-between">
                      <span className="font-medium">{notification.title}</span>
                      <Badge 
                        variant={notification.type === "error" ? "destructive" : 
                                notification.type === "warning" ? "outline" : "default"}
                        className="ml-2"
                      >
                        {notification.type}
                      </Badge>
                    </div>
                    <span className="text-sm text-muted-foreground">{notification.description}</span>
                    <span className="mt-1 text-xs text-muted-foreground">2 mins ago</span>
                  </DropdownMenuItem>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
          </Button>
          
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
