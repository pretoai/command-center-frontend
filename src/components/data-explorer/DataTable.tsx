
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  ArrowUpDown, 
  Eye, 
  Filter,
  Settings
} from "lucide-react";
import { DataPoint } from './DataExplorerLogic';

interface DataTableProps {
  data: DataPoint[];
  loading: boolean;
  selectedRows?: string[];
  onRowSelectionChange?: (selectedIds: string[]) => void;
}

export const DataTable: React.FC<DataTableProps> = ({ 
  data, 
  loading, 
  selectedRows = [], 
  onRowSelectionChange 
}) => {
  const [sortColumn, setSortColumn] = useState<string>('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  const handleRowSelect = (id: string) => {
    if (!onRowSelectionChange) return;
    
    const newSelection = selectedRows.includes(id) 
      ? selectedRows.filter(rowId => rowId !== id)
      : [...selectedRows, id];
    
    onRowSelectionChange(newSelection);
  };

  const handleSelectAll = () => {
    if (!onRowSelectionChange) return;
    
    const newSelection = selectedRows.length === data.length 
      ? [] 
      : data.map(d => d.id);
    
    onRowSelectionChange(newSelection);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-sm text-muted-foreground">Loading data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium">{data.length} records</span>
          {selectedRows.length > 0 && (
            <Badge variant="secondary">{selectedRows.length} selected</Badge>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Column Filters
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Customize View
          </Button>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              {onRowSelectionChange && (
                <TableHead className="w-10">
                  <Checkbox 
                    checked={selectedRows.length === data.length && data.length > 0}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
              )}
              <TableHead>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleSort('metric')}
                  className="h-auto p-0 font-medium"
                >
                  Metric
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleSort('city')}
                  className="h-auto p-0 font-medium"
                >
                  City
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleSort('value')}
                  className="h-auto p-0 font-medium"
                >
                  Value
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleSort('timestamp')}
                  className="h-auto p-0 font-medium"
                >
                  Timestamp
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={onRowSelectionChange ? 8 : 7} className="text-center h-24 text-muted-foreground">
                  No data found. Try adjusting your query parameters.
                </TableCell>
              </TableRow>
            ) : (
              data.map((row) => (
                <TableRow key={row.id}>
                  {onRowSelectionChange && (
                    <TableCell>
                      <Checkbox 
                        checked={selectedRows.includes(row.id)}
                        onCheckedChange={() => handleRowSelect(row.id)}
                      />
                    </TableCell>
                  )}
                  <TableCell className="font-medium">{row.metric}</TableCell>
                  <TableCell>{row.city}</TableCell>
                  <TableCell>{typeof row.value === 'number' ? row.value.toFixed(1) : row.value}</TableCell>
                  <TableCell className="text-sm">
                    {new Date(row.timestamp).toLocaleDateString()} {new Date(row.timestamp).toLocaleTimeString()}
                  </TableCell>
                  <TableCell className="text-sm">{row.source}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={row.verified ? "default" : "secondary"}
                      className={row.verified ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}
                    >
                      {row.verified ? 'Verified' : 'Unverified'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
