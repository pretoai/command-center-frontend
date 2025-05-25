import React, { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MoreHorizontal, AlertCircle, AlertTriangle, AlertOctagon, CheckCircle, Search, User, XCircle } from "lucide-react";
import { ValidationItem } from './ValidationWorkspace';
import { 
  Pagination, 
  PaginationContent, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from "@/components/ui/pagination";

interface ValidationQueueProps {
  items: ValidationItem[];
  searchQuery: string;
  onSelectItem: (item: ValidationItem) => void;
  onStatusChange: (itemId: string, status: ValidationItem['status']) => void;
  onAssign: (itemId: string, assignee: string) => void;
  selectedItems?: ValidationItem[];
  onSelectionChange?: (items: ValidationItem[]) => void;
}

export const ValidationQueue: React.FC<ValidationQueueProps> = ({
  items,
  searchQuery,
  onSelectItem,
  onStatusChange,
  onAssign,
  selectedItems = [],
  onSelectionChange
}) => {
  // Filter items based on search query
  const filteredItems = items.filter(item => 
    !searchQuery || 
    item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.dataType.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.issueType.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handleSelectAll = (checked: boolean) => {
    if (onSelectionChange) {
      if (checked) {
        onSelectionChange(filteredItems);
      } else {
        onSelectionChange([]);
      }
    }
  };
  
  const handleSelectItem = (item: ValidationItem, checked: boolean) => {
    if (onSelectionChange) {
      if (checked) {
        onSelectionChange([...selectedItems, item]);
      } else {
        onSelectionChange(selectedItems.filter(selectedItem => selectedItem.id !== item.id));
      }
    }
  };
  
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return <AlertOctagon className="h-5 w-5 text-red-500" />;
      case 'High':
        return <AlertCircle className="h-5 w-5 text-orange-500" />;
      case 'Medium':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'Low':
        return <AlertCircle className="h-5 w-5 text-blue-500" />;
      default:
        return null;
    }
  };
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'New':
        return <Badge className="bg-blue-500">New</Badge>;
      case 'In Review':
        return <Badge className="bg-yellow-500">In Review</Badge>;
      case 'Needs More Data':
        return <Badge className="bg-purple-500">Needs More Data</Badge>;
      case 'Validated':
        return <Badge className="bg-green-500">Validated</Badge>;
      case 'Rejected':
        return <Badge className="bg-red-500">Rejected</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };
  
  const getAssignee = (assignee: string | null) => {
    if (!assignee) {
      return <span className="text-muted-foreground text-sm">Unassigned</span>;
    }
    
    // In a real app, you'd fetch the user's details from an API
    const initials = assignee
      .split(' ')
      .map(name => name.charAt(0))
      .join('');
    
    return (
      <div className="flex items-center gap-2">
        <Avatar className="h-6 w-6">
          <AvatarFallback className="text-xs">{initials}</AvatarFallback>
        </Avatar>
        <span className="text-sm">{assignee}</span>
      </div>
    );
  };

  const isAllSelected = selectedItems.length === filteredItems.length && filteredItems.length > 0;
  const isIndeterminate = selectedItems.length > 0 && selectedItems.length < filteredItems.length;
  
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-auto">
        <Table>
          <TableHeader className="sticky top-0 bg-background z-10">
            <TableRow>
              <TableHead className="w-[40px]">
                <Checkbox 
                  checked={isAllSelected}
                  onCheckedChange={handleSelectAll}
                  className={isIndeterminate ? "data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground [&>svg]:opacity-50" : ""}
                />
              </TableHead>
              <TableHead className="w-[40px]">Severity</TableHead>
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Data Type</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Detection Time</TableHead>
              <TableHead>Issue Type</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredItems.length > 0 ? (
              filteredItems.map(item => (
                <TableRow 
                  key={item.id} 
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => onSelectItem(item)}
                >
                  <TableCell onClick={(e) => e.stopPropagation()} className="p-2">
                    <Checkbox 
                      checked={selectedItems.some(selectedItem => selectedItem.id === item.id)}
                      onCheckedChange={(checked) => handleSelectItem(item, !!checked)}
                    />
                  </TableCell>
                  <TableCell className="p-2">
                    {getSeverityIcon(item.severity)}
                  </TableCell>
                  <TableCell className="font-mono text-xs">{item.id}</TableCell>
                  <TableCell>{item.dataType}</TableCell>
                  <TableCell>{item.location}</TableCell>
                  <TableCell>{item.source}</TableCell>
                  <TableCell className="whitespace-nowrap">{item.detectionTime}</TableCell>
                  <TableCell>{item.issueType}</TableCell>
                  <TableCell>{getAssignee(item.assignedTo)}</TableCell>
                  <TableCell>{getStatusBadge(item.status)}</TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()} className="p-2">
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className="h-8 w-8 p-0"
                      >
                        <User className="h-4 w-4" />
                      </Button>
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => onSelectItem(item)}>
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            View History
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => onStatusChange(item.id, 'validated')}>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Mark as Validated
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => onStatusChange(item.id, 'rejected')}>
                            <XCircle className="h-4 w-4 mr-2" />
                            Mark as Rejected
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => onStatusChange(item.id, 'needs-more-data')}>
                            <AlertTriangle className="h-4 w-4 mr-2" />
                            Needs More Data
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={11} className="h-32 text-center">
                  No validation items match your criteria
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
              <PaginationLink href="#">3</PaginationLink>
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
