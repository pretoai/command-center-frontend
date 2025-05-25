
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  SelectValue
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Sliders,
  FileText,
  X
} from "lucide-react";
import { Metric } from '@/types/metric';

interface MetricTestingInterfaceProps {
  metric: Metric | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const MetricTestingInterface: React.FC<MetricTestingInterfaceProps> = ({
  metric,
  open,
  onOpenChange
}) => {
  const [testData, setTestData] = useState('');
  const [testResults, setTestResults] = useState<any>(null);
  const [selectedDataset, setSelectedDataset] = useState('');
  const [testParameters, setTestParameters] = useState({});

  if (!metric) return null;

  const runTest = () => {
    // Simulate test execution
    const mockResults = {
      score: Math.random() * 100,
      confidence: Math.random() * 100,
      breakdown: {
        'Data Quality': Math.random() * 100,
        'Coverage': Math.random() * 100,
        'Reliability': Math.random() * 100
      },
      thresholds: {
        high: 80,
        medium: 60,
        low: 40
      }
    };
    setTestResults(mockResults);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold">
              Test Metric: {metric.name}
            </DialogTitle>
            <Badge variant="outline">Version {metric.version || '1.0'}</Badge>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-4"
            onClick={() => onOpenChange(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>
        
        <Tabs defaultValue="configuration" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="configuration">
              <Sliders className="h-4 w-4 mr-2" />
              Configuration
            </TabsTrigger>
            <TabsTrigger value="data">
              <FileText className="h-4 w-4 mr-2" />
              Test Data
            </TabsTrigger>
            <TabsTrigger value="results">
              <FileText className="h-4 w-4 mr-2" />
              Results
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="configuration" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dataset">Test Dataset</Label>
                <Select value={selectedDataset} onValueChange={setSelectedDataset}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select test dataset" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sample">Sample Data</SelectItem>
                    <SelectItem value="historical">Historical Data</SelectItem>
                    <SelectItem value="live">Live Data</SelectItem>
                    <SelectItem value="custom">Custom Data</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="confidence">Confidence Level</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="95%" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="90">90%</SelectItem>
                    <SelectItem value="95">95%</SelectItem>
                    <SelectItem value="99">99%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="parameters">Test Parameters</Label>
              <Textarea 
                id="parameters"
                placeholder="Enter test parameters as JSON..."
                rows={4}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Algorithm Configuration</Label>
              <div className="bg-gray-50 p-3 rounded-md">
                <div className="text-sm">
                  <strong>Formula:</strong> {metric.formula || 'Default calculation'}
                </div>
                <div className="text-sm mt-1">
                  <strong>Data Type:</strong> {metric.dataType}
                </div>
                <div className="text-sm mt-1">
                  <strong>Sources:</strong> {metric.sources.join(', ')}
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="data" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="testData">Test Data Input</Label>
              <Textarea 
                id="testData"
                value={testData}
                onChange={(e) => setTestData(e.target.value)}
                placeholder="Enter test data (JSON format)..."
                rows={10}
              />
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline">Load Sample Data</Button>
              <Button variant="outline">Import from File</Button>
              <Button variant="outline">Use Live Data</Button>
            </div>
          </TabsContent>
          
          <TabsContent value="results" className="space-y-4 mt-4">
            {testResults ? (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {testResults.score.toFixed(1)}
                    </div>
                    <div className="text-sm text-blue-600">Safety Score</div>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {testResults.confidence.toFixed(1)}%
                    </div>
                    <div className="text-sm text-green-600">Confidence</div>
                  </div>
                  
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">
                      {Object.keys(testResults.breakdown).length}
                    </div>
                    <div className="text-sm text-purple-600">Components</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Score Breakdown</h4>
                  {Object.entries(testResults.breakdown).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span className="text-sm">{key}</span>
                      <span className="text-sm font-medium">{(value as number).toFixed(1)}</span>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Threshold Analysis</h4>
                  <div className="space-y-1">
                    {Object.entries(testResults.thresholds).map(([level, threshold]) => (
                      <div key={level} className="flex justify-between items-center text-sm">
                        <span className="capitalize">{level} Safety</span>
                        <span>{threshold}+ points</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-yellow-50 p-3 rounded-md">
                  <h4 className="font-medium text-yellow-800">Recommendations</h4>
                  <ul className="text-sm text-yellow-700 mt-1 space-y-1">
                    <li>• Consider increasing data collection frequency</li>
                    <li>• Review source reliability scores</li>
                    <li>• Validate threshold configurations</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <p>No test results available. Run a test to see results here.</p>
              </div>
            )}
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={runTest}>
            Run Test
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
