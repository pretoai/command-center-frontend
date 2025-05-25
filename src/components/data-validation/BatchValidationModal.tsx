
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { ValidationItem } from './types';

interface BatchValidationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedItems: string[];
  onBatchComplete: () => void;
}

export const BatchValidationModal: React.FC<BatchValidationModalProps> = ({
  isOpen,
  onClose,
  selectedItems,
  onBatchComplete
}) => {
  const [action, setAction] = useState('validate');
  const [notes, setNotes] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async () => {
    setProcessing(true);
    
    // Simulate batch processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Batch Operation Complete",
      description: `Successfully processed ${selectedItems.length} items`
    });
    
    setProcessing(false);
    onBatchComplete();
  };

  const getActionDescription = (action: string) => {
    switch (action) {
      case 'validate':
        return 'Mark all selected items as validated';
      case 'reject':
        return 'Mark all selected items as rejected';
      case 'flag':
        return 'Flag all selected items for review';
      case 'assign':
        return 'Assign all selected items to a user';
      default:
        return '';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Batch Validation Operation</DialogTitle>
          <DialogDescription>
            Perform an action on {selectedItems.length} selected items
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          <div>
            <Label htmlFor="action">Action</Label>
            <Select value={action} onValueChange={setAction}>
              <SelectTrigger id="action" className="mt-1">
                <SelectValue placeholder="Select action" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="validate">Validate All</SelectItem>
                <SelectItem value="reject">Reject All</SelectItem>
                <SelectItem value="flag">Flag for Review</SelectItem>
                <SelectItem value="assign">Assign to User</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground mt-1">
              {getActionDescription(action)}
            </p>
          </div>

          <div>
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea 
              id="notes" 
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes about this batch operation..."
              className="mt-1"
            />
          </div>

          <div className="bg-muted p-4 rounded-md">
            <h4 className="font-medium mb-2">Selected Items ({selectedItems.length})</h4>
            <div className="flex flex-wrap gap-2">
              {selectedItems.slice(0, 10).map((itemId) => (
                <Badge key={itemId} variant="secondary">
                  Item {itemId}
                </Badge>
              ))}
              {selectedItems.length > 10 && (
                <Badge variant="outline">
                  +{selectedItems.length - 10} more
                </Badge>
              )}
            </div>
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={processing}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={processing}>
            {processing ? 'Processing...' : 'Execute Batch Operation'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
