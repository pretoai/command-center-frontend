
import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface MetricStatusSummaryProps {
  activeCount: number;
  draftCount: number;
  deprecatedCount: number;
  onFilterByStatus: (status: string | null) => void;
}

export const MetricStatusSummary: React.FC<MetricStatusSummaryProps> = ({
  activeCount,
  draftCount,
  deprecatedCount,
  onFilterByStatus
}) => {
  return (
    <div className="px-6 py-3 bg-muted/30 border-b flex items-center justify-between">
      <div className="text-sm text-muted-foreground">
        <span>Status summary:</span>
      </div>
      
      <div className="flex items-center space-x-4">
        <Button 
          variant="ghost" 
          size="sm"
          className="h-8 px-3"
          onClick={() => onFilterByStatus('active')}
        >
          <Badge className="mr-2 bg-green-500">{activeCount}</Badge>
          Active
        </Button>
        
        <Button 
          variant="ghost" 
          size="sm"
          className="h-8 px-3"
          onClick={() => onFilterByStatus('draft')}
        >
          <Badge className="mr-2 bg-yellow-500">{draftCount}</Badge>
          Draft
        </Button>
        
        <Button 
          variant="ghost" 
          size="sm"
          className="h-8 px-3"
          onClick={() => onFilterByStatus('deprecated')}
        >
          <Badge className="mr-2 bg-gray-500">{deprecatedCount}</Badge>
          Deprecated
        </Button>
      </div>
    </div>
  );
};
