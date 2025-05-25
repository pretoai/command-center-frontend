
import React from 'react';
import { Metric } from './MetricConfigurationLogic';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Eye, 
  Edit,
  PlayCircle,
  MoreHorizontal
} from "lucide-react";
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
  onSelectAll,
}) => {
  const allSelected = metrics.length > 0 && selectedIds.length === metrics.length;
  const someSelected = selectedIds.length > 0 && selectedIds.length < metrics.length;
  
  return (
    <div className="h-full overflow-auto border-t">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10">
              <Checkbox 
                checked={allSelected} 
                onCheckedChange={(checked) => onSelectAll(!!checked)}
                className={someSelected ? "opacity-60" : ""}
              />
            </TableHead>
            <TableHead className="w-14">ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Data Sources</TableHead>
            <TableHead>Last Updated</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {metrics.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center h-24 text-muted-foreground">
                No metrics found.
              </TableCell>
            </TableRow>
          ) : (
            metrics.map(metric => (
              <TableRow key={metric.id}>
                <TableCell>
                  <Checkbox 
                    checked={selectedIds.includes(metric.id)}
                    onCheckedChange={(checked) => onSelectMetric(metric.id, !!checked)}
                  />
                </TableCell>
                <TableCell className="font-mono text-xs">
                  {metric.id}
                </TableCell>
                <TableCell>
                  <div className="font-medium">{metric.name}</div>
                  <div className="text-xs text-muted-foreground truncate max-w-[200px]">
                    {metric.description}
                  </div>
                </TableCell>
                <TableCell>{metric.category}</TableCell>
                <TableCell>
                  <Badge className={
                    metric.status === 'Active' 
                      ? 'bg-green-500' 
                      : metric.status === 'Draft' 
                      ? 'bg-yellow-500' 
                      : 'bg-gray-500'
                  }>
                    {metric.status}
                  </Badge>
                </TableCell>
                <TableCell>{metric.dataSourceCount}</TableCell>
                <TableCell>{metric.lastUpdated}</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end space-x-1">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => onViewDetails(metric)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => onEditMetric(metric)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => onTestMetric(metric)}
                    >
                      <PlayCircle className="h-4 w-4" />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onEditMetric(metric)}>
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onViewDetails(metric)}>
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onTestMetric(metric)}>
                          Test Metric
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};
