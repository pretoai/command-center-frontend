
import React from 'react';
import { DataSource } from '@/pages/DataSourcesPage';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Database, Globe, Radio, Users, FileText, Play, Pause, MoreHorizontal } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface DataSourcesGridProps {
  sources: DataSource[];
  onDeleteSource: (id: string) => void;
  onRunNow: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

const DataSourcesGrid: React.FC<DataSourcesGridProps> = ({
  sources,
  onDeleteSource,
  onRunNow,
  onToggleStatus
}) => {
  const getSourceIcon = (type: string) => {
    switch (type) {
      case 'api':
        return <Database className="h-5 w-5 text-blue-500" />;
      case 'web-scraper':
        return <Globe className="h-5 w-5 text-purple-500" />;
      case 'social-listener':
        return <Radio className="h-5 w-5 text-pink-500" />;
      case 'partner-feed':
        return <Users className="h-5 w-5 text-green-500" />;
      case 'manual-input':
        return <FileText className="h-5 w-5 text-orange-500" />;
      default:
        return <Database className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string, healthScore: number) => {
    if (status === 'error') return 'bg-red-500';
    if (status === 'paused') return 'bg-gray-400';
    if (healthScore >= 90) return 'bg-green-500';
    if (healthScore >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getStatusText = (status: string, healthScore: number) => {
    if (status === 'error') return 'Error';
    if (status === 'paused') return 'Paused';
    if (healthScore >= 90) return 'Healthy';
    if (healthScore >= 70) return 'Degraded';
    return 'Critical';
  };

  const getLastCollectionText = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch (error) {
      return 'Unknown';
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {sources.length > 0 ? (
        sources.map((source) => (
          <Card key={source.id} className="overflow-hidden border transition-all hover:shadow-md">
            <CardHeader className="p-4 pb-0">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-primary/5">
                    {getSourceIcon(source.type)}
                  </div>
                  <div>
                    <h3 className="font-medium leading-none">{source.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {source.type.replace('-', ' ')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <div className={`w-2.5 h-2.5 rounded-full ${getStatusColor(source.status, source.healthScore)}`}></div>
                  <span className="text-xs font-medium">
                    {getStatusText(source.status, source.healthScore)}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <div className="text-xs text-muted-foreground">Health Score</div>
                  <div className={`text-lg font-semibold ${
                    source.healthScore >= 90 ? 'text-green-600' :
                    source.healthScore >= 70 ? 'text-yellow-600' :
                    'text-red-600'
                  }`}>
                    {source.healthScore}%
                  </div>
                </div>
                <div className="w-10 h-10 relative">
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
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-3">
                {source.categories.map((category) => (
                  <Badge key={category} variant="outline" className="text-xs">
                    {category}
                  </Badge>
                ))}
              </div>
              
              <div>
                <div className="text-xs text-muted-foreground">Last Collection</div>
                <div className="text-sm">{getLastCollectionText(source.lastCollection)}</div>
              </div>
            </CardContent>
            <CardFooter className="p-2 bg-muted/30 flex justify-between">
              <div className="flex gap-1">
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => onRunNow(source.id)}
                  title="Run now"
                >
                  <Play className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="h-8 w-8"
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
                  className="h-8 w-8"
                  title="View logs"
                >
                  <FileText className="h-4 w-4" />
                </Button>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="h-8 w-8"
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
            </CardFooter>
          </Card>
        ))
      ) : (
        <div className="col-span-full flex justify-center py-12 border rounded-md bg-muted/10">
          <div className="text-center">
            <p className="text-muted-foreground">No sources found.</p>
            <p className="text-muted-foreground text-sm">Try adjusting your filters or add a new source.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataSourcesGrid;
