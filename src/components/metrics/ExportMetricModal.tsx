
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { toast } from "sonner";
import { Metric } from './MetricConfigurationLogic';
import {
  Download,
  FileJson,
  FileText,
  Code,
  DatabaseBackup,
  Check,
  X
} from "lucide-react";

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
  onOpenChange,
}) => {
  const [exportFormat, setExportFormat] = useState("json");
  const [includeOptions, setIncludeOptions] = useState({
    metadata: true,
    algorithm: true,
    thresholds: true,
    dataSources: true,
    visualizationSettings: false,
    usageStats: false,
    versionHistory: false
  });
  
  const selectedMetrics = metrics.filter(m => selectedMetricIds.includes(m.id));
  
  const handleExport = () => {
    // In a real app, this would generate a file for download
    toast.success(`${selectedMetrics.length} metrics exported as ${exportFormat.toUpperCase()}`);
    onOpenChange(false);
  };
  
  const toggleOption = (option: string) => {
    setIncludeOptions(prev => ({
      ...prev,
      [option]: !prev[option as keyof typeof prev]
    }));
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <div className="flex justify-between items-start">
            <DialogTitle>Export Metrics</DialogTitle>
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
            <h3 className="text-sm font-medium mb-2">Export Format</h3>
            <Select value={exportFormat} onValueChange={setExportFormat}>
              <SelectTrigger>
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="json">
                  <div className="flex items-center">
                    <FileJson className="h-4 w-4 mr-2" />
                    <span>JSON</span>
                  </div>
                </SelectItem>
                <SelectItem value="csv">
                  <div className="flex items-center">
                    <FileText className="h-4 w-4 mr-2" />
                    <span>CSV</span>
                  </div>
                </SelectItem>
                <SelectItem value="xml">
                  <div className="flex items-center">
                    <Code className="h-4 w-4 mr-2" />
                    <span>XML</span>
                  </div>
                </SelectItem>
                <SelectItem value="backup">
                  <div className="flex items-center">
                    <DatabaseBackup className="h-4 w-4 mr-2" />
                    <span>Full Backup</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-3">
            <h3 className="text-sm font-medium mb-2">Include in Export</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="metadata" 
                  checked={includeOptions.metadata}
                  onCheckedChange={() => toggleOption('metadata')}
                />
                <label 
                  htmlFor="metadata" 
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Metadata
                </label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="algorithm" 
                  checked={includeOptions.algorithm}
                  onCheckedChange={() => toggleOption('algorithm')}
                />
                <label 
                  htmlFor="algorithm" 
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Algorithm Configuration
                </label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="thresholds" 
                  checked={includeOptions.thresholds}
                  onCheckedChange={() => toggleOption('thresholds')}
                />
                <label 
                  htmlFor="thresholds" 
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Thresholds
                </label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="dataSources" 
                  checked={includeOptions.dataSources}
                  onCheckedChange={() => toggleOption('dataSources')}
                />
                <label 
                  htmlFor="dataSources" 
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Data Source Mappings
                </label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="visualizationSettings" 
                  checked={includeOptions.visualizationSettings}
                  onCheckedChange={() => toggleOption('visualizationSettings')}
                />
                <label 
                  htmlFor="visualizationSettings" 
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Visualization Settings
                </label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="usageStats" 
                  checked={includeOptions.usageStats}
                  onCheckedChange={() => toggleOption('usageStats')}
                />
                <label 
                  htmlFor="usageStats" 
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Usage Statistics
                </label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="versionHistory" 
                  checked={includeOptions.versionHistory}
                  onCheckedChange={() => toggleOption('versionHistory')}
                />
                <label 
                  htmlFor="versionHistory" 
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Version History
                </label>
              </div>
            </div>
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleExport}
            disabled={selectedMetrics.length === 0}
          >
            <Download className="h-4 w-4 mr-2" />
            Export {selectedMetrics.length} {selectedMetrics.length === 1 ? 'Metric' : 'Metrics'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
