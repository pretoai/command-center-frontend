
import React, { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Metric } from './MetricConfigurationLogic';
import { toast } from "sonner";

interface EditMetricDrawerProps {
  metric: Metric | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onMetricUpdated: (metric: Metric) => void;
}

export const EditMetricDrawer: React.FC<EditMetricDrawerProps> = ({
  metric,
  open,
  onOpenChange,
  onMetricUpdated,
}) => {
  const [name, setName] = useState(metric?.name || '');
  const [description, setDescription] = useState(metric?.description || '');
  const [category, setCategory] = useState(metric?.category || '');
  const [status, setStatus] = useState<'Active' | 'Draft' | 'Deprecated'>(
    (metric?.status as 'Active' | 'Draft' | 'Deprecated') || 'Draft'
  );
  
  // Reset state when metric changes
  React.useEffect(() => {
    if (metric) {
      setName(metric.name);
      setDescription(metric.description);
      setCategory(metric.category);
      setStatus(metric.status);
    }
  }, [metric]);

  const handleSave = () => {
    if (!metric) return;
    
    const updatedMetric: Metric = {
      ...metric,
      name,
      description,
      category,
      status,
      lastUpdated: new Date().toISOString().split('T')[0],
    };
    
    onMetricUpdated(updatedMetric);
    onOpenChange(false);
    toast.success("Metric updated successfully");
  };

  if (!metric) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-lg w-full">
        <SheetHeader>
          <SheetTitle>Edit Metric</SheetTitle>
          <SheetDescription>
            Make changes to the metric configuration.
          </SheetDescription>
        </SheetHeader>
        
        <div className="py-6 space-y-6">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">Name</label>
            <Input 
              id="name"
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="Metric name" 
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-medium">Description</label>
            <Textarea 
              id="description"
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              placeholder="Describe the purpose and usage of this metric" 
              rows={4}
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="category" className="text-sm font-medium">Category</label>
            <Input 
              id="category"
              value={category} 
              onChange={(e) => setCategory(e.target.value)} 
              placeholder="Metric category" 
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="status" className="text-sm font-medium">Status</label>
            <Select 
              value={status} 
              onValueChange={(value: 'Active' | 'Draft' | 'Deprecated') => setStatus(value)}
            >
              <SelectTrigger id="status">
                <SelectValue placeholder="Select a status" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Status</SelectLabel>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Deprecated">Deprecated</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          
          <Separator />
          
          <div className="flex flex-col space-y-4">
            <div className="text-sm font-medium">Version Information</div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              <div className="text-sm text-muted-foreground">Current Version:</div>
              <div className="text-sm">{metric.version}</div>
              
              <div className="text-sm text-muted-foreground">Last Updated:</div>
              <div className="text-sm">{metric.lastUpdated}</div>
              
              <div className="text-sm text-muted-foreground">Used In:</div>
              <div className="text-sm">{metric.usedInCities} cities</div>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Changes
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};
