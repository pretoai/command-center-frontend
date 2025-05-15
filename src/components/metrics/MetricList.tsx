
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Edit, Copy, ArrowUpDown } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Metric } from './MetricConfiguration';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";

interface MetricListProps {
  metrics: Metric[];
}

export const MetricList: React.FC<MetricListProps> = ({ metrics }) => {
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
  
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-auto">
        <Table>
          <TableHeader className="sticky top-0 bg-background z-10">
            <TableRow>
              <TableHead className="w-[120px]">Status</TableHead>
              <TableHead>Metric Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="w-[100px]">Sources</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="w-[80px]">Version</TableHead>
              <TableHead className="w-[100px]">Cities</TableHead>
              <TableHead>
                <div className="flex items-center">
                  Confidence
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </div>
              </TableHead>
              <TableHead className="w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {metrics.length > 0 ? (
              metrics.map(metric => (
                <TableRow key={metric.id} className="hover:bg-muted/50">
                  <TableCell>{getStatusBadge(metric.status)}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{metric.name}</div>
                      <div className="text-xs text-muted-foreground">{metric.id}</div>
                    </div>
                  </TableCell>
                  <TableCell>{metric.category}</TableCell>
                  <TableCell>{metric.dataSourceCount}</TableCell>
                  <TableCell>{metric.lastUpdated}</TableCell>
                  <TableCell>v{metric.version}</TableCell>
                  <TableCell>{metric.usedInCities}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <span className="font-medium">{metric.confidenceScore}</span>
                      <div className="ml-2 w-16 h-2 bg-gray-200 rounded overflow-hidden">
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
                    <div className="flex items-center space-x-1">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Copy className="h-4 w-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem>Clone</DropdownMenuItem>
                          <DropdownMenuItem>Test</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>View Usage</DropdownMenuItem>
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
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} className="h-32 text-center">
                  No metrics match your criteria
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      
      <div className="border-t p-2">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
};
