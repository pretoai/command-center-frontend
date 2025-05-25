
import React from 'react';
import { Button } from "@/components/ui/button";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Metric } from '@/types/metric';

interface ExportMetricModalProps {
  metrics: Metric[];
  selectedMetricIds: string[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ExportMetricModal: React.FC<ExportMetricModalProps> = ({
  metrics,
  selectedMetricIds,
  open,
  onOpenChange
}) => {
  const [format, setFormat] = React.useState<string>('json');
  const [includeConfig, setIncludeConfig] = React.useState(true);
  const [includeData, setIncludeData] = React.useState(false);

  const selectedMetrics = metrics.filter(m => selectedMetricIds.includes(m.id));

  const handleExport = () => {
    const exportData = {
      format,
      includeConfig,
      includeData,
      metrics: selectedMetrics,
      exportedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `metrics-export-${new Date().toISOString().split('T')[0]}.${format}`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Export Metrics</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label className="text-sm font-medium">
              Exporting {selectedMetrics.length} metric(s)
            </Label>
            <div className="mt-2 max-h-32 overflow-y-auto border rounded p-2">
              {selectedMetrics.map((metric) => (
                <div key={metric.id} className="text-sm py-1">
                  {metric.name}
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="format">Export Format</Label>
            <Select value={format} onValueChange={setFormat}>
              <SelectTrigger>
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="json">JSON</SelectItem>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="xlsx">Excel</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Include in Export</Label>
            
            <div className="flex items-center space-x-2">
              <Checkbox
                id="includeConfig"
                checked={includeConfig}
                onCheckedChange={(checked) => setIncludeConfig(checked as boolean)}
              />
              <Label htmlFor="includeConfig" className="text-sm">
                Configuration & Settings
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="includeData"
                checked={includeData}
                onCheckedChange={(checked) => setIncludeData(checked as boolean)}
              />
              <Label htmlFor="includeData" className="text-sm">
                Historical Data
              </Label>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleExport}>
            Export
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
