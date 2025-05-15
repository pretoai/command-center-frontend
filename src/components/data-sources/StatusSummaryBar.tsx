
import React from 'react';
import { Badge } from "@/components/ui/badge";

interface StatusSummaryBarProps {
  statusCounts: {
    healthy: number;
    degraded: number;
    failed: number;
    paused: number;
  };
}

const StatusSummaryBar: React.FC<StatusSummaryBarProps> = ({ statusCounts }) => {
  return (
    <div className="bg-background rounded-lg border p-4">
      <div className="text-sm font-medium mb-2">Status Summary</div>
      <div className="flex flex-wrap gap-3">
        <div 
          className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-md cursor-pointer hover:bg-green-100"
          title="Click to filter by healthy sources"
        >
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-sm font-medium">Healthy</span>
          <Badge variant="outline" className="bg-green-100 text-green-800 ml-1">
            {statusCounts.healthy}
          </Badge>
        </div>
        
        <div 
          className="flex items-center gap-2 bg-yellow-50 text-yellow-700 px-3 py-1.5 rounded-md cursor-pointer hover:bg-yellow-100"
          title="Click to filter by degraded sources"
        >
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <span className="text-sm font-medium">Degraded</span>
          <Badge variant="outline" className="bg-yellow-100 text-yellow-800 ml-1">
            {statusCounts.degraded}
          </Badge>
        </div>
        
        <div 
          className="flex items-center gap-2 bg-red-50 text-red-700 px-3 py-1.5 rounded-md cursor-pointer hover:bg-red-100"
          title="Click to filter by failed sources"
        >
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-sm font-medium">Failed</span>
          <Badge variant="outline" className="bg-red-100 text-red-800 ml-1">
            {statusCounts.failed}
          </Badge>
        </div>
        
        <div 
          className="flex items-center gap-2 bg-gray-50 text-gray-700 px-3 py-1.5 rounded-md cursor-pointer hover:bg-gray-100"
          title="Click to filter by paused sources"
        >
          <div className="w-3 h-3 rounded-full bg-gray-400"></div>
          <span className="text-sm font-medium">Paused</span>
          <Badge variant="outline" className="bg-gray-100 text-gray-800 ml-1">
            {statusCounts.paused}
          </Badge>
        </div>
      </div>
    </div>
  );
};

export default StatusSummaryBar;
