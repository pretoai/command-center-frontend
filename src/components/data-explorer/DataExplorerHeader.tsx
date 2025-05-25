
import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Plus, 
  Download, 
  RefreshCw
} from "lucide-react";

interface DataExplorerHeaderProps {
  onRefresh: () => void;
  onExport: (format: string) => void;
  onSaveView: (name: string) => void;
  lastUpdated: string;
}

export const DataExplorerHeader: React.FC<DataExplorerHeaderProps> = ({
  onRefresh,
  onExport,
  onSaveView,
  lastUpdated
}) => {
  return (
    <div className="p-6 border-b">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Data Explorer</h1>
          <div className="flex items-center mt-1 text-sm text-muted-foreground">
            <span>Last updated: {lastUpdated}</span>
            <span className="mx-2">•</span>
            <Badge variant="outline" className="text-xs">Live Data</Badge>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={() => onSaveView("New View")}>
            <Plus className="h-4 w-4 mr-2" />
            Create View
          </Button>
          <Button variant="outline" size="sm" onClick={() => onExport("csv")}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm" onClick={onRefresh}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <div className="w-96">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search data points..." 
              className="pl-8" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};
