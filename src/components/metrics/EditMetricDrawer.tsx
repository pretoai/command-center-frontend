
import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter
} from "@/components/ui/sheet";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Metric } from '@/types/metric';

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
  onMetricUpdated
}) => {
  const [formData, setFormData] = React.useState<Partial<Metric>>({});

  React.useEffect(() => {
    if (metric) {
      setFormData(metric);
    }
  }, [metric]);

  const handleSave = () => {
    if (metric && formData) {
      const updatedMetric: Metric = {
        ...metric,
        ...formData,
        updatedAt: new Date().toISOString(),
      };
      onMetricUpdated(updatedMetric);
      onOpenChange(false);
    }
  };

  if (!metric) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[600px] sm:max-w-[600px]">
        <SheetHeader>
          <SheetTitle>Edit Metric: {metric.name}</SheetTitle>
        </SheetHeader>
        
        <ScrollArea className="h-[calc(100vh-200px)] mt-6">
          <div className="space-y-6">
            <div>
              <Label htmlFor="name">Metric Name</Label>
              <Input
                id="name"
                value={formData.name || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>

            <div>
              <Label htmlFor="category">Category</Label>
              <Select 
                value={formData.category || ''} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Overall Safety">Overall Safety</SelectItem>
                  <SelectItem value="Harassment Level">Harassment Level</SelectItem>
                  <SelectItem value="Transportation Safety">Transportation Safety</SelectItem>
                  <SelectItem value="Petty Crime">Petty Crime</SelectItem>
                  <SelectItem value="Health & Medical">Health & Medical</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="dataType">Data Type</Label>
              <Select 
                value={formData.dataType || ''} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, dataType: value as any }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select data type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="number">Number</SelectItem>
                  <SelectItem value="percentage">Percentage</SelectItem>
                  <SelectItem value="boolean">Boolean</SelectItem>
                  <SelectItem value="text">Text</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="priority">Priority</Label>
              <Select 
                value={formData.priority || ''} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, priority: value as any }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="status">Status</Label>
              <Select 
                value={formData.status || ''} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, status: value as any }))}
              >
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

            <div>
              <Label htmlFor="formula">Formula (Optional)</Label>
              <Textarea
                id="formula"
                value={formData.formula || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, formula: e.target.value }))}
                placeholder="Enter calculation formula..."
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="isSystem"
                checked={formData.isSystem || false}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isSystem: checked }))}
              />
              <Label htmlFor="isSystem">System Metric</Label>
            </div>
          </div>
        </ScrollArea>

        <SheetFooter className="mt-6">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Changes
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
