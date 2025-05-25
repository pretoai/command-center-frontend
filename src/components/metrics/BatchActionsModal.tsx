
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Metric } from './MetricConfigurationLogic';
import { AlertTriangle, CheckCircle, X } from "lucide-react";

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
  const [action, setAction] = useState("status");
  const [newStatus, setNewStatus] = useState("Active");
  
  const selectedMetrics = metrics.filter(m => selectedMetricIds.includes(m.id));
  
  const handleApply = () => {
    onBatchAction(action, newStatus);
    toast.success(`Applied ${action} change to ${selectedMetrics.length} metrics`);
    onOpenChange(false);
  };
  
  const getActionDescription = () => {
    switch (action) {
      case "status":
        return `Change status to "${newStatus}" for ${selectedMetrics.length} metrics`;
      case "export":
        return `Export ${selectedMetrics.length} metrics`;
      case "delete":
        return `Delete ${selectedMetrics.length} metrics`;
      default:
        return "";
    }
  };
  
  const isDestructiveAction = action === "delete";
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <div className="flex justify-between items-start">
            <div>
              <DialogTitle>Batch Actions</DialogTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Apply actions to multiple metrics at once
              </p>
            </div>
            <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium mb-3">Selected Metrics ({selectedMetrics.length})</h3>
            {selectedMetrics.length > 0 ? (
              <div className="border rounded-md max-h-40 overflow-y-auto">
                <div className="p-3 divide-y">
                  {selectedMetrics.map(metric => (
                    <div key={metric.id} className="flex items-center justify-between py-2">
                      <div className="flex items-center">
                        <span className="text-sm">{metric.name}</span>
                        <span className="text-xs text-muted-foreground ml-2">{metric.id}</span>
                      </div>
                      <Badge className={
                        metric.status === 'Active' 
                          ? 'bg-green-500' 
                          : metric.status === 'Draft' 
                          ? 'bg-yellow-500' 
                          : 'bg-gray-500'
                      }>
                        {metric.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="border rounded-md p-4 text-center">
                <div className="text-muted-foreground">No metrics selected</div>
              </div>
            )}
          </div>
          
          <div className="space-y-3">
            <h3 className="text-sm font-medium mb-2">Select Action</h3>
            <RadioGroup value={action} onValueChange={setAction} className="space-y-3">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="status" id="status" />
                <Label htmlFor="status">Change Status</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="export" id="export" />
                <Label htmlFor="export">Export</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="delete" id="delete" />
                <Label htmlFor="delete" className="text-red-500 font-medium">Delete</Label>
              </div>
            </RadioGroup>
          </div>
          
          {action === "status" && (
            <div className="space-y-3">
              <h3 className="text-sm font-medium mb-2">New Status</h3>
              <Select value={newStatus} onValueChange={setNewStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Select new status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Deprecated">Deprecated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
          
          <div className={`p-4 rounded-md ${
            isDestructiveAction ? 'bg-red-50 border border-red-200' : 'bg-blue-50 border border-blue-200'
          }`}>
            <div className="flex items-start">
              {isDestructiveAction ? (
                <AlertTriangle className="h-5 w-5 text-red-500 mr-3 mt-0.5" />
              ) : (
                <CheckCircle className="h-5 w-5 text-blue-500 mr-3 mt-0.5" />
              )}
              <div>
                <h4 className={`font-medium ${isDestructiveAction ? 'text-red-700' : 'text-blue-700'}`}>
                  {isDestructiveAction ? 'Warning' : 'Confirmation'}
                </h4>
                <p className={`text-sm mt-1 ${isDestructiveAction ? 'text-red-600' : 'text-blue-600'}`}>
                  {getActionDescription()}
                </p>
                {isDestructiveAction && (
                  <p className="text-sm mt-2 text-red-600 font-medium">
                    This action cannot be undone!
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleApply}
            disabled={selectedMetrics.length === 0}
            variant={isDestructiveAction ? "destructive" : "default"}
          >
            Apply to {selectedMetrics.length} {selectedMetrics.length === 1 ? 'Metric' : 'Metrics'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
