
import React from 'react';
import { DataSource } from '@/pages/DataSourcesPage';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Pause, FileText, MoreHorizontal } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface DataSourcesListProps {
  sources: DataSource[];
  onDeleteSource: (id: string) => void;
  onRunNow: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

const DataSourcesList: React.FC<DataSourcesListProps> = ({
  sources,
  onDeleteSource,
  onRunNow,
  onToggleStatus
}) => {
  const renderStatusIndicator = (status: string, healthScore: number) => {
    const getStatusColor = () => {
      if (status === 'error') return 'bg-red-500';
      if (status === 'paused') return 'bg-gray-400';
      if (healthScore >= 90) return 'bg-green-500';
      if (healthScore >= 70) return 'bg-yellow-500';
      return 'bg-red-500';
    };

    return (
      <div className="flex items-center gap-2">
        <div className={`w-3 h-3 rounded-full ${getStatusColor()}`}></div>
        <span className={status === 'error' ? 'text-red-600' : ''}>
          {status === 'error' ? 'Error' : 
           status === 'paused' ? 'Paused' : 
           healthScore >= 90 ? 'Healthy' : 
           healthScore >= 70 ? 'Degraded' : 'Critical'}
        </span>
      </div>
    );
  };

  const renderSourceType = (type: string) => {
    const types: Record<string, { label: string, color: string }> = {
      'api': { label: 'API', color: 'bg-blue-100 text-blue-800' },
      'web-scraper': { label: 'Web Scraper', color: 'bg-purple-100 text-purple-800' },
      'social-listener': { label: 'Social Listener', color: 'bg-pink-100 text-pink-800' },
      'partner-feed': { label: 'Partner Feed', color: 'bg-green-100 text-green-800' },
      'manual-input': { label: 'Manual Input', color: 'bg-orange-100 text-orange-800' }
    };

    const sourceType = types[type] || { label: type, color: 'bg-gray-100 text-gray-800' };

    return (
      <Badge variant="outline" className={`${sourceType.color} capitalize`}>
        {sourceType.label}
      </Badge>
    );
  };

  const getLastCollectionText = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch (error) {
      return 'Unknown';
    }
  };

  return (
    <div className="border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[120px]">Status</TableHead>
            <TableHead>Source Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Categories</TableHead>
            <TableHead className="w-[100px] text-center">Health</TableHead>
            <TableHead className="w-[180px]">Last Collection</TableHead>
            <TableHead className="text-right w-[150px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sources.length > 0 ? (
            sources.map((source) => (
              <TableRow key={source.id}>
                <TableCell>{renderStatusIndicator(source.status, source.healthScore)}</TableCell>
                <TableCell className="font-medium">{source.name}</TableCell>
                <TableCell>{renderSourceType(source.type)}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {source.categories.map((category) => (
                      <Badge key={category} variant="outline" className="bg-gray-100 text-xs">
                        {category}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex justify-center items-center">
                    <div className="w-12 h-12 relative">
                      <svg viewBox="0 0 36 36" className="w-full h-full">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#e9ecef"
                          strokeWidth="3"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke={source.healthScore >= 90 ? '#4CAF50' : source.healthScore >= 70 ? '#FFC107' : '#F44336'}
                          strokeWidth="3"
                          strokeDasharray={`${source.healthScore}, 100`}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold">
                        {source.healthScore}%
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-muted-foreground text-sm">
                    {getLastCollectionText(source.lastCollection)}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => onRunNow(source.id)}
                      title="Run now"
                    >
                      <Play className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => onToggleStatus(source.id)}
                      title={source.status === 'paused' ? 'Resume' : 'Pause'}
                    >
                      {source.status === 'paused' ? (
                        <Play className="h-4 w-4" />
                      ) : (
                        <Pause className="h-4 w-4" />
                      )}
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      title="View logs"
                    >
                      <FileText className="h-4 w-4" />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          title="More options"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Edit Source</DropdownMenuItem>
                        <DropdownMenuItem>Duplicate Source</DropdownMenuItem>
                        <DropdownMenuItem>Export Configuration</DropdownMenuItem>
                        <DropdownMenuItem>View Dependencies</DropdownMenuItem>
                        <DropdownMenuItem 
                          className="text-destructive"
                          onClick={() => onDeleteSource(source.id)}
                        >
                          Delete Source
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-6 text-muted-foreground">
                No sources found. Try adjusting your filters or add a new source.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default DataSourcesList;
