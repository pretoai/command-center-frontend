
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Eye, Edit, Play, MoreHorizontal, Settings, GitBranch, Network } from "lucide-react";
import { Metric } from "@/types/metric";

interface MetricListProps {
  metrics: Metric[];
  onViewDetails: (metric: Metric) => void;
  onEditMetric: (metric: Metric) => void;
  onTestMetric: (metric: Metric) => void;
  selectedIds: string[];
  onSelectMetric: (metricId: string, isSelected: boolean) => void;
  onSelectAll: (isSelected: boolean) => void;
}

export const MetricList: React.FC<MetricListProps> = ({
  metrics,
  onViewDetails,
  onEditMetric,
  onTestMetric,
  selectedIds,
  onSelectMetric,
  onSelectAll
}) => {
  const allSelected = metrics.length > 0 && selectedIds.length === metrics.length;
  const someSelected = selectedIds.length > 0 && selectedIds.length < metrics.length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'deprecated': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'overall-safety': 'bg-blue-100 text-blue-800',
      'harassment': 'bg-purple-100 text-purple-800',
      'petty-crime': 'bg-red-100 text-red-800',
      'transportation': 'bg-green-100 text-green-800',
      'health-medical': 'bg-orange-100 text-orange-800',
      'digital-safety': 'bg-cyan-100 text-cyan-800',
      'cultural-safety': 'bg-pink-100 text-pink-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox
                checked={allSelected}
                onCheckedChange={onSelectAll}
                ref={(el) => {
                  if (el) {
                    (el as any).indeterminate = someSelected;
                  }
                }}
              />
            </TableHead>
            <TableHead>Metric</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Data Sources</TableHead>
            <TableHead>Confidence</TableHead>
            <TableHead>Cities</TableHead>
            <TableHead>Updated</TableHead>
            <TableHead className="w-16">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {metrics.map((metric) => (
            <TableRow key={metric.id}>
              <TableCell>
                <Checkbox
                  checked={selectedIds.includes(metric.id)}
                  onCheckedChange={(checked) => onSelectMetric(metric.id, checked as boolean)}
                />
              </TableCell>
              <TableCell>
                <div className="space-y-1">
                  <div className="font-medium">{metric.name}</div>
                  <div className="text-sm text-muted-foreground">{metric.description}</div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={getCategoryColor(metric.category)}>
                  {metric.category.replace('-', ' ')}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={getStatusColor(metric.status)}>
                  {metric.status}
                </Badge>
              </TableCell>
              <TableCell>{metric.dataSources.length}</TableCell>
              <TableCell>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${metric.confidenceScore}%` }}
                    />
                  </div>
                  <span className="text-sm">{metric.confidenceScore}%</span>
                </div>
              </TableCell>
              <TableCell>{metric.usedInCities}</TableCell>
              <TableCell>{metric.lastUpdated}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onViewDetails(metric)}>
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEditMetric(metric)}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Metric
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onTestMetric(metric)}>
                      <Play className="h-4 w-4 mr-2" />
                      Test Metric
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => console.log('Algorithm config', metric.id)}>
                      <Settings className="h-4 w-4 mr-2" />
                      Algorithm Config
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => console.log('Version comparison', metric.id)}>
                      <GitBranch className="h-4 w-4 mr-2" />
                      Version History
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => console.log('Dependencies', metric.id)}>
                      <Network className="h-4 w-4 mr-2" />
                      Dependencies
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
