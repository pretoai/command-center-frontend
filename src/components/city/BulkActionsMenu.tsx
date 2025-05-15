
import React from 'react';
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { CheckSquare, Pause, Play, FileOutput, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface BulkActionsMenuProps {
  selectedCount: number;
  onClear: () => void;
}

export const BulkActionsMenu = ({ selectedCount, onClear }: BulkActionsMenuProps) => {
  const handleBulkAction = (action: string) => {
    // In a real app, this would call an API to perform the action
    toast.success(`${action} action initiated`, {
      description: `${action} action for ${selectedCount} cities has been initiated.`
    });
    onClear();
  };
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <CheckSquare className="h-4 w-4 mr-2" />
          {selectedCount} Selected
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem onClick={() => handleBulkAction('Pause')}>
          <Pause className="h-4 w-4 mr-2" />
          Pause Cities
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleBulkAction('Activate')}>
          <Play className="h-4 w-4 mr-2" />
          Activate Cities
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleBulkAction('Export')}>
          <FileOutput className="h-4 w-4 mr-2" />
          Export Configurations
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleBulkAction('Delete')} className="text-red-600">
          <Trash2 className="h-4 w-4 mr-2" />
          Delete Cities
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
