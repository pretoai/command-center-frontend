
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
  FileText, 
  Calculator, 
  BarChart, 
  LineChart,
  History,
  X
} from "lucide-react";
import { Metric } from '@/types/metric';

interface MetricDetailViewProps {
  metric: Metric | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEditMetric: (metric: Metric) => void;
}

export const MetricDetailView: React.FC<MetricDetailViewProps> = ({
  metric,
  open,
  onOpenChange,
  onEditMetric
}) => {
  if (!metric) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'configuring': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold">{metric.name}</DialogTitle>
            <Badge className={getStatusColor(metric.status)}>
              {metric.status}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Version {metric.version || '1.0'} • Last updated {metric.lastUpdated}
          </p>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-4"
            onClick={() => onOpenChange(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>
        
        <ScrollArea className="max-h-[70vh] pr-4">
          <div className="space-y-6">
            {/* Overview Section */}
            <div className="space-y-4">
              <div className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                <h3 className="text-lg font-medium">Overview</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Category</label>
                  <p className="text-sm">{metric.category}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Data Type</label>
                  <p className="text-sm">{metric.dataType}</p>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Description</label>
                <p className="text-sm">{metric.description}</p>
              </div>
            </div>

            {/* Algorithm Section */}
            <div className="space-y-4">
              <div className="flex items-center">
                <Calculator className="h-5 w-5 mr-2" />
                <h3 className="text-lg font-medium">Algorithm Configuration</h3>
              </div>
              {metric.formula && (
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Formula</label>
                  <div className="bg-gray-50 p-3 rounded-md">
                    <code className="text-sm">{metric.formula}</code>
                  </div>
                </div>
              )}
            </div>

            {/* Usage Statistics */}
            <div className="space-y-4">
              <div className="flex items-center">
                <BarChart className="h-5 w-5 mr-2" />
                <h3 className="text-lg font-medium">Usage Statistics</h3>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {metric.confidenceScore || 0}%
                  </div>
                  <div className="text-sm text-blue-600">
                    Confidence Score
                  </div>
                  <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${metric.confidenceScore || 0}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {metric.usedInCities || 0}
                  </div>
                  <div className="text-sm text-green-600">Cities Using</div>
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {metric.dataSourceCount || 0}
                  </div>
                  <div className="text-sm text-purple-600">Data Sources</div>
                </div>
              </div>
            </div>

            {/* Data Sources */}
            <div className="space-y-4">
              <div className="flex items-center">
                <LineChart className="h-5 w-5 mr-2" />
                <h3 className="text-lg font-medium">Data Sources</h3>
              </div>
              <div className="space-y-2">
                {metric.sources.map((source, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm">{source}</span>
                    <Badge variant="outline">Active</Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Version History */}
            <div className="space-y-4">
              <div className="flex items-center">
                <History className="h-5 w-5 mr-2" />
                <h3 className="text-lg font-medium">Version History</h3>
              </div>
              <div className="space-y-2">
                <div className="border rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium">Version {metric.version || '1.0'}</span>
                      <span className="text-sm text-muted-foreground ml-2">Current</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{metric.lastUpdated}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Created by {metric.createdBy}
                  </p>
                </div>
              </div>
            </div>

            {/* Validation Rules */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Validation Rules</h3>
              <div className="space-y-2">
                {metric.validationRules.map((rule) => (
                  <div key={rule.id} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-medium capitalize">{rule.type}</span>
                      <Badge variant={rule.isActive ? 'default' : 'secondary'}>
                        {rule.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {rule.errorMessage}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {metric.tags.map((tag, index) => (
                  <Badge key={index} variant="outline">{tag}</Badge>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={() => onEditMetric(metric)}>
            Edit Metric
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
