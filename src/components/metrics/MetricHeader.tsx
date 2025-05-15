
import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DownloadIcon, UploadIcon, PlusIcon, LayoutListIcon, LayoutGridIcon, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface MetricHeaderProps {
  activeMetricsCount: number;
  onSearch: (query: string) => void;
  onViewChange: (view: 'list' | 'grid') => void;
  onCreateMetric: () => void;
  onExport: () => void;
  onImport: () => void;
  selectedCount: number;
  onBatchActions: () => void;
}

export const MetricHeader: React.FC<MetricHeaderProps> = ({ 
  activeMetricsCount,
  onSearch,
  onViewChange,
  onCreateMetric,
  onExport,
  onImport,
  selectedCount,
  onBatchActions
}) => {
  return (
    <div className="px-6 py-4 border-b">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Metric Configuration</h1>
          <div className="flex items-center mt-1 text-sm text-muted-foreground">
            <span>{activeMetricsCount} active metrics</span>
            <span className="mx-2">•</span>
            <Badge variant="outline" className="text-xs">v2.4.1</Badge>
            {selectedCount > 0 && (
              <>
                <span className="mx-2">•</span>
                <Badge variant="secondary" className="text-xs">{selectedCount} selected</Badge>
              </>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={onImport}>
            <UploadIcon className="h-4 w-4 mr-2" />
            Import
          </Button>
          <Button variant="outline" size="sm" onClick={onExport}>
            <DownloadIcon className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm" onClick={onCreateMetric}>
            <PlusIcon className="h-4 w-4 mr-2" />
            Create Metric
          </Button>
          
          {selectedCount > 0 && (
            <Button 
              variant="secondary" 
              size="sm"
              onClick={onBatchActions}
            >
              Actions ({selectedCount})
            </Button>
          )}
        </div>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <div className="w-80">
          <Input 
            placeholder="Search metrics by name..." 
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-9 w-9 p-0"
            onClick={() => onViewChange('list')}
          >
            <LayoutListIcon className="h-5 w-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            className="h-9 w-9 p-0"
            onClick={() => onViewChange('grid')}
          >
            <LayoutGridIcon className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};
