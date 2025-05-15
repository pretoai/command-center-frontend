
import React from 'react';
import { 
  Table, 
  TableHeader, 
  TableRow, 
  TableHead, 
  TableBody, 
  TableCell 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import { Edit, MoreHorizontal, Copy, BarChart, Eye, Calculator } from "lucide-react";
import { Metric } from './MetricConfiguration';

interface MetricListProps {
  metrics: Metric[];
  onViewDetails: (metric: Metric) => void;
  onEditMetric: (metric: Metric) => void;
  onTestMetric: (metric: Metric) => void;
  selectedIds: string[];
  onSelectMetric: (id: string, isSelected: boolean) => void;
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

  const allSelected = metrics.length > 0 && selectedIds.length === metrics.length;
  const someSelected = selectedIds.length > 0 && selectedIds.length < metrics.length;
  
  return (
    <div className="h-full overflow-auto">
      <Table>
        <TableHeader className="sticky top-0 bg-background z-10">
          <TableRow>
            <TableHead className="w-[50px]">
              <Checkbox 
                checked={allSelected} 
                indeterminate={someSelected}
                onCheckedChange={onSelectAll}
              />
            </TableHead>
            <TableHead className="w-[120px]">Status</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead className="text-center">Sources</TableHead>
            <TableHead>Last Updated</TableHead>
            <TableHead>Version</TableHead>
            <TableHead className="text-center">Cities</TableHead>
            <TableHead className="text-center">Confidence</TableHead>
            <TableHead className="w-[100px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {metrics.length > 0 ? (
            metrics.map(metric => (
              <TableRow key={metric.id} className="cursor-pointer hover:bg-muted/40">
                <TableCell>
                  <Checkbox 
                    checked={selectedIds.includes(metric.id)}
                    onCheckedChange={(checked) => onSelectMetric(metric.id, !!checked)}
                    onClick={(e) => e.stopPropagation()}
                  />
                </TableCell>
                <TableCell onClick={() => onViewDetails(metric)}>
                  {getStatusBadge(metric.status)}
                </TableCell>
                <TableCell onClick={() => onViewDetails(metric)} className="font-medium">
                  <div>{metric.name}</div>
                  <div className="text-xs text-muted-foreground">{metric.id}</div>
                </TableCell>
                <TableCell onClick={() => onViewDetails(metric)}>{metric.category}</TableCell>
                <TableCell onClick={() => onViewDetails(metric)} className="text-center">{metric.dataSourceCount}</TableCell>
                <TableCell onClick={() => onViewDetails(metric)}>{metric.lastUpdated}</TableCell>
                <TableCell onClick={() => onViewDetails(metric)}>{metric.version}</TableCell>
                <TableCell onClick={() => onViewDetails(metric)} className="text-center">{metric.usedInCities}</TableCell>
                <TableCell onClick={() => onViewDetails(metric)}>
                  <div className="flex items-center justify-center">
                    <span className="font-medium mr-2">{metric.confidenceScore}</span>
                    <div className="w-20 h-2 bg-gray-200 rounded overflow-hidden">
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
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={(e) => {
                        e.stopPropagation();
                        onTestMetric(metric);
                      }}
                    >
                      <Calculator className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditMetric(metric);
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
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
                        <DropdownMenuItem>
                          <BarChart className="h-4 w-4 mr-2" /> View Usage
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={10} className="text-center py-8 text-muted-foreground">
                No metrics found matching your criteria
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};
