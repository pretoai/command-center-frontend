
import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RefreshCw, Settings, Bell } from "lucide-react";

export const SystemStatusIndicator: React.FC = () => {
  const [lastUpdated, setLastUpdated] = React.useState(new Date());

  const handleRefresh = () => {
    setLastUpdated(new Date());
  };

  return (
    <div className="flex items-center gap-4">
      <div className="text-right">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
          <Badge className="bg-green-100 text-green-800">System Healthy</Badge>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Last updated: {lastUpdated.toLocaleTimeString()}
        </p>
      </div>
      
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={handleRefresh}>
          <RefreshCw className="h-4 w-4 mr-1" />
          Refresh
        </Button>
        <Button variant="outline" size="sm">
          <Bell className="h-4 w-4 mr-1" />
          Notifications
        </Button>
        <Button variant="outline" size="sm">
          <Settings className="h-4 w-4 mr-1" />
          Settings
        </Button>
      </div>
    </div>
  );
};
