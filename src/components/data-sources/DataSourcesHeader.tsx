
import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, List, Grid } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface DataSourcesHeaderProps {
  sourceCount: number;
  viewMode: 'list' | 'grid';
  setViewMode: (mode: 'list' | 'grid') => void;
  onAddSource: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const DataSourcesHeader: React.FC<DataSourcesHeaderProps> = ({
  sourceCount,
  viewMode,
  setViewMode,
  onAddSource,
  searchQuery,
  setSearchQuery
}) => {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold">Data Source Configuration</h1>
        <p className="text-muted-foreground mt-1">
          Manage and configure data sources for safety information collection
        </p>
        <div className="mt-2 inline-flex items-center">
          <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-md font-medium">
            {sourceCount} Sources
          </span>
        </div>
      </div>
      
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:w-64 md:w-80">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search sources..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                Bulk Actions
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Pause Selected</DropdownMenuItem>
              <DropdownMenuItem>Activate Selected</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">Delete Selected</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <div className="border rounded-md flex">
            <Button
              variant="ghost"
              size="icon"
              className={`rounded-none ${viewMode === 'list' ? 'bg-muted' : ''}`}
              onClick={() => setViewMode('list')}
              title="List view"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`rounded-none ${viewMode === 'grid' ? 'bg-muted' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid view"
            >
              <Grid className="h-4 w-4" />
            </Button>
          </div>
          
          <Button onClick={onAddSource} size="sm">
            <Plus className="mr-1 h-4 w-4" />
            Add Source
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DataSourcesHeader;
