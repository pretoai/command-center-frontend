import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart, Edit, MoreHorizontal, Copy, Calculator, Eye } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Metric } from './MetricConfigurationLogic';

interface MetricGridProps {
  metrics: Metric[];
  onViewDetails: (metric: Metric) => void;
  onEditMetric: (metric: Metric) => void;
  onTestMetric: (metric: Metric) => void;
}

export const MetricGrid: React.FC<MetricGridProps> = ({ 
  metrics,
  onViewDetails,
  onEditMetric,
  onTestMetric 
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-500">Active</Badge>;
      case 'Draft':
        return <Badge className="bg-yellow-500">Draft</Badge>;
      case 'Deprecated':
        return <Badge className="bg-gray-500">Deprecated</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getCategoryIcon = (category: string) => {
    // Simple function to return an icon based on category
    return <BarChart className="h-8 w-8 text-primary/80" />;
  };
  
  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto">
      {metrics.length > 0 ? (
        metrics.map(metric => (
          <Card 
            key={metric.id} 
            className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onViewDetails(metric)}
          >
            <CardHeader className="p-4 pb-2 flex flex-row justify-between items-start">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  {getStatusBadge(metric.status)}
                  <span className="text-xs text-muted-foreground">{metric.id}</span>
                </div>
                <h3 className="font-semibold">{metric.name}</h3>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => onViewDetails(metric)}>
                    <Eye className="h-4 w-4 mr-2" /> View Details
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEditMetric(metric)}>
                    <Edit className="h-4 w-4 mr-2" /> Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onTestMetric(metric)}>
                    <Calculator className="h-4 w-4 mr-2" /> Test
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Copy className="h-4 w-4 mr-2" /> Clone
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <BarChart className="h-4 w-4 mr-2" /> View Usage
                  </DropdownMenuItem>
                  <DropdownMenuItem>Export Configuration</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  {metric.status === 'Active' ? (
                    <DropdownMenuItem className="text-yellow-600">Disable</DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem className="text-green-600">Enable</DropdownMenuItem>
                  )}
                  {metric.status !== 'Deprecated' && (
                    <DropdownMenuItem className="text-red-600">Deprecate</DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-sm text-muted-foreground mb-3">{metric.description}</div>
              
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 bg-muted/30 rounded text-center">
                  <div className="text-xs text-muted-foreground">Sources</div>
                  <div className="font-medium">{metric.dataSourceCount}</div>
                </div>
                <div className="p-2 bg-muted/30 rounded text-center">
                  <div className="text-xs text-muted-foreground">Cities</div>
                  <div className="font-medium">{metric.usedInCities}</div>
                </div>
              </div>
              
              <div className="mt-3">
                <div className="text-xs text-muted-foreground mb-1">Confidence score</div>
                <div className="flex items-center">
                  <span className="font-medium mr-2">{metric.confidenceScore}</span>
                  <div className="flex-1 h-2 bg-gray-200 rounded overflow-hidden">
                    <div 
                      className={`h-full ${
                        metric.confidenceScore >= 90 ? "bg-green-500" :
                        metric.confidenceScore >= 70 ? "bg-yellow-500" :
                        "bg-red-500"
                      }`}
                      style={{ width: `${metric.confidenceScore}%` }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex justify-between">
              <div className="text-xs text-muted-foreground">
                <span>v{metric.version}</span>
                <span className="mx-1">•</span>
                <span>Updated {metric.lastUpdated}</span>
              </div>
              <div className="flex space-x-1">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-8 w-8 p-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    onTestMetric(metric);
                  }}
                >
                  <Calculator className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-8 w-8 p-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditMetric(metric);
                  }}
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))
      ) : (
        <div className="col-span-full py-8 text-center text-muted-foreground">
          No metrics found matching your criteria
        </div>
      )}
    </div>
  );
};
