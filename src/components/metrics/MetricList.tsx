
import React from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Metric } from '@/types/metric';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { MoreHorizontal, Eye, Edit, Play } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'configuring': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const allSelected = metrics.length > 0 && selectedIds.length === metrics.length;
  const someSelected = selectedIds.length > 0 && selectedIds.length < metrics.length;

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox
                checked={allSelected}
                ref={(ref) => {
                  if (ref) ref.indeterminate = someSelected;
                }}
                onCheckedChange={(checked) => onSelectAll(checked as boolean)}
              />
            </TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Data Type</TableHead>
            <TableHead>Sources</TableHead>
            <TableHead>Cities</TableHead>
            <TableHead>Confidence</TableHead>
            <TableHead>Updated</TableHead>
            <TableHead className="w-20">Actions</TableHead>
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
              <TableCell className="font-medium">{metric.name}</TableCell>
              <TableCell>{metric.category}</TableCell>
              <TableCell>
                <Badge className={getStatusColor(metric.status)}>
                  {metric.status}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={getPriorityColor(metric.priority)}>
                  {metric.priority}
                </Badge>
              </TableCell>
              <TableCell className="capitalize">{metric.dataType}</TableCell>
              <TableCell>{metric.dataSourceCount || metric.sources.length}</TableCell>
              <TableCell>{metric.usedInCities || 0}</TableCell>
              <TableCell>{metric.confidenceScore || 0}%</TableCell>
              <TableCell>{metric.lastUpdated || metric.updatedAt}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onViewDetails(metric)}>
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEditMetric(metric)}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onTestMetric(metric)}>
                      <Play className="mr-2 h-4 w-4" />
                      Test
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
