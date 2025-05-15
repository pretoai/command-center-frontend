
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { FilterX, Search, SortAsc } from "lucide-react";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ValidationFilterDrawer } from "./ValidationFilterDrawer";

interface ValidationHeaderProps {
  pendingCount: number;
  criticalCount: number;
  onSearch: (query: string) => void;
  onBatchAction: (action: string, selectedIds: string[]) => void;
}

export const ValidationHeader: React.FC<ValidationHeaderProps> = ({
  pendingCount,
  criticalCount,
  onSearch,
  onBatchAction
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    onSearch(e.target.value);
  };
  
  return (
    <div className="border-b pb-4 pt-2 px-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Data Validation Workspace</h1>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="text-sm font-medium">Pending:</div>
            <Badge className="bg-blue-500">{pendingCount}</Badge>
          </div>
          <div className="flex items-center space-x-2">
            <div className="text-sm font-medium">Critical:</div>
            <Badge className="bg-red-500">{criticalCount}</Badge>
          </div>
          <Button variant="outline" size="sm">My Assignments</Button>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search validation items..."
            className="pl-9"
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
        
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => setShowFilters(true)}
        >
          <FilterX className="h-4 w-4 mr-2" />
          Filters
        </Button>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <SortAsc className="h-4 w-4 mr-2" />
              Sort
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Sort By</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Severity (High to Low)</DropdownMenuItem>
            <DropdownMenuItem>Severity (Low to High)</DropdownMenuItem>
            <DropdownMenuItem>Date (Newest First)</DropdownMenuItem>
            <DropdownMenuItem>Date (Oldest First)</DropdownMenuItem>
            <DropdownMenuItem>Data Type</DropdownMenuItem>
            <DropdownMenuItem>Location</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              Batch Actions
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>With Selected Items</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => onBatchAction('validate', [])}>
              Validate All
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onBatchAction('reject', [])}>
              Reject All
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onBatchAction('assign', [])}>
              Assign to User
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onBatchAction('priority', [])}>
              Set Priority
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      
      <ValidationFilterDrawer 
        isOpen={showFilters} 
        onClose={() => setShowFilters(false)} 
      />
    </div>
  );
};
