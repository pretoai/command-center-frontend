
import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Metric } from '@/types/metric';

interface BatchActionsModalProps {
  metrics: Metric[];
  selectedMetricIds: string[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onBatchAction: (action: string, status: string) => void;
}

export const BatchActionsModal: React.FC<BatchActionsModalProps> = ({
  metrics,
  selectedMetricIds,
  open,
  onOpenChange,
  onBatchAction
}) => {
  const [action, setAction] = React.useState<string>('');
  const [status, setStatus] = React.useState<string>('');
  const [note, setNote] = React.useState<string>('');

  const selectedMetrics = metrics.filter(m => selectedMetricIds.includes(m.id));

  const handleExecute = () => {
    onBatchAction(action, status);
    onOpenChange(false);
    setAction('');
    setStatus('');
    setNote('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Batch Actions</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div>
            <Label className="text-sm font-medium">Selected Metrics ({selectedMetrics.length})</Label>
            <ScrollArea className="h-24 mt-2 border rounded-md p-2">
              {selectedMetrics.map((metric) => (
                <div key={metric.id} className="flex items-center justify-between py-1">
                  <span className="text-sm">{metric.name}</span>
                  <Badge variant="outline">{metric.status}</Badge>
                </div>
              ))}
            </ScrollArea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="action">Action</Label>
              <Select value={action} onValueChange={setAction}>
                <SelectTrigger>
                  <SelectValue placeholder="Select action" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="status">Change Status</SelectItem>
                  <SelectItem value="delete">Delete Metrics</SelectItem>
                  <SelectItem value="export">Export Metrics</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {action === 'status' && (
              <div>
                <Label htmlFor="status">New Status</Label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="configuring">Configuring</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          <div>
            <Label htmlFor="note">Notes (Optional)</Label>
            <Textarea
              id="note"
              placeholder="Add a note about this batch action..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleExecute}
            disabled={!action || (action === 'status' && !status)}
          >
            Execute Action
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
