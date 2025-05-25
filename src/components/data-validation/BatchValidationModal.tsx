
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertTriangle, CheckCircle, X } from "lucide-react";
import { ValidationItem } from './ValidationWorkspace';

interface BatchValidationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedItems: ValidationItem[];
  onBatchAction: (action: string, items: ValidationItem[], note?: string) => void;
}

export const BatchValidationModal: React.FC<BatchValidationModalProps> = ({
  isOpen,
  onClose,
  selectedItems,
  onBatchAction
}) => {
  const [action, setAction] = useState<string>('');
  const [note, setNote] = useState('');
  const [confirmDangerous, setConfirmDangerous] = useState(false);

  const actionOptions = [
    { value: 'validate', label: 'Validate All', description: 'Mark all items as validated', dangerous: false },
    { value: 'reject', label: 'Reject All', description: 'Mark all items as rejected', dangerous: true },
    { value: 'assign', label: 'Assign to User', description: 'Assign all items to a specific user', dangerous: false },
    { value: 'priority', label: 'Change Priority', description: 'Update priority level for all items', dangerous: false },
    { value: 'request-data', label: 'Request More Data', description: 'Mark all items as needing more data', dangerous: false },
  ];

  const selectedAction = actionOptions.find(opt => opt.value === action);
  const isDangerous = selectedAction?.dangerous || false;

  const handleExecute = () => {
    if (isDangerous && !confirmDangerous) return;
    
    onBatchAction(action, selectedItems, note);
    onClose();
    
    // Reset form
    setAction('');
    setNote('');
    setConfirmDangerous(false);
  };

  const getImpactSummary = () => {
    const severityCounts = selectedItems.reduce((acc, item) => {
      acc[item.severity] = (acc[item.severity] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(severityCounts).map(([severity, count]) => (
      <Badge key={severity} variant="outline" className="text-xs">
        {count} {severity}
      </Badge>
    ));
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Batch Validation Action</DialogTitle>
          <DialogDescription>
            Apply an action to {selectedItems.length} selected validation items
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label>Action</Label>
            <Select value={action} onValueChange={setAction}>
              <SelectTrigger>
                <SelectValue placeholder="Select an action..." />
              </SelectTrigger>
              <SelectContent>
                {actionOptions.map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex items-center gap-2">
                      {option.dangerous && <AlertTriangle className="h-4 w-4 text-red-500" />}
                      <div>
                        <div>{option.label}</div>
                        <div className="text-xs text-muted-foreground">{option.description}</div>
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedAction && (
            <div className="p-3 border rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 mb-2">
                {isDangerous ? (
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                ) : (
                  <CheckCircle className="h-4 w-4 text-green-500" />
                )}
                <span className="font-medium">{selectedAction.label}</span>
              </div>
              <div className="text-sm text-muted-foreground mb-3">
                {selectedAction.description}
              </div>
              <div className="flex flex-wrap gap-1">
                {getImpactSummary()}
              </div>
            </div>
          )}

          <div>
            <Label>Note (Optional)</Label>
            <Textarea
              placeholder="Add a note explaining the reason for this batch action..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
            />
          </div>

          {isDangerous && (
            <div className="p-3 border border-red-200 rounded-lg bg-red-50">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                <div className="flex-1">
                  <div className="font-medium text-red-800 mb-1">
                    Dangerous Action Warning
                  </div>
                  <div className="text-sm text-red-600 mb-3">
                    This action will {action === 'reject' ? 'reject' : 'modify'} {selectedItems.length} validation items. 
                    This cannot be undone easily. Please confirm you want to proceed.
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="confirm-dangerous"
                      checked={confirmDangerous}
                      onCheckedChange={(checked) => setConfirmDangerous(checked === true)}
                    />
                    <Label htmlFor="confirm-dangerous" className="text-sm text-red-700">
                      I understand the consequences and want to proceed
                    </Label>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-muted p-3 rounded-lg">
            <div className="text-sm font-medium mb-2">Selected Items Summary:</div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-muted-foreground">Total Items:</div>
                <div className="font-medium">{selectedItems.length}</div>
              </div>
              <div>
                <div className="text-muted-foreground">Data Types:</div>
                <div className="font-medium">
                  {[...new Set(selectedItems.map(item => item.dataType))].length} unique
                </div>
              </div>
              <div>
                <div className="text-muted-foreground">Cities:</div>
                <div className="font-medium">
                  {[...new Set(selectedItems.map(item => item.location))].length} unique
                </div>
              </div>
              <div>
                <div className="text-muted-foreground">Sources:</div>
                <div className="font-medium">
                  {[...new Set(selectedItems.map(item => item.source))].length} unique
                </div>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleExecute} 
            disabled={!action || (isDangerous && !confirmDangerous)}
            variant={isDangerous ? 'destructive' : 'default'}
          >
            {isDangerous && <AlertTriangle className="h-4 w-4 mr-1" />}
            Execute Action
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
