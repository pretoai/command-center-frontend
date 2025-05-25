import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Play, 
  Square, 
  RotateCcw, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Code,
  Database,
  Timer,
  Bug,
  Activity,
  Download,
  Settings,
  Save,
  Eye
} from "lucide-react";
import { toast } from "sonner";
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
  const [activeTab, setActiveTab] = useState("manual");
  const [testResult, setTestResult] = useState<number | null>(null);
  const [testLevel, setTestLevel] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  
  const [source1Value, setSource1Value] = useState("78");
  const [source2Value, setSource2Value] = useState("65");
  const [source3Value, setSource3Value] = useState("52");
  
  const runTest = () => {
    // Simple weighted average calculation based on the input values
    const val1 = parseFloat(source1Value) || 0;
    const val2 = parseFloat(source2Value) || 0;
    const val3 = parseFloat(source3Value) || 0;
    
    // Apply weights (60%, 30%, 10%)
    const result = (val1 * 0.6) + (val2 * 0.3) + (val3 * 0.1);
    setTestResult(parseFloat(result.toFixed(1)));
    
    // Determine safety level
    if (result >= 67) {
      setTestLevel("High Safety");
    } else if (result >= 34) {
      setTestLevel("Medium Safety");
    } else {
      setTestLevel("Low Safety");
    }
    
    setShowResult(true);
  };
  
  const getResultBadgeColor = () => {
    if (!testLevel) return "bg-gray-500";
    
    switch (testLevel) {
      case "High Safety":
        return "bg-green-500";
      case "Medium Safety":
        return "bg-yellow-500";
      case "Low Safety":
        return "bg-red-500";
      default:
        return "bg-blue-500";
    }
  };
  
  if (!metric) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex justify-between items-start">
            <div>
              <DialogTitle>Test Metric: {metric.name}</DialogTitle>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline" className="bg-muted/50">{metric.id}</Badge>
                <Badge variant="outline" className="bg-blue-50">v{metric.version}</Badge>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="mb-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-3 mb-6">
              <TabsTrigger value="manual" className="flex items-center">
                <Sliders className="h-4 w-4 mr-2" />
                Manual Input
              </TabsTrigger>
              <TabsTrigger value="sample" className="flex items-center">
                <FileText className="h-4 w-4 mr-2" />
                Sample Data
              </TabsTrigger>
              <TabsTrigger value="batch" className="flex items-center">
                <FileText className="h-4 w-4 mr-2" />
                Batch Test
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="manual" className="space-y-4">
              <div className="bg-muted/30 p-4 rounded-md">
                <h3 className="font-medium mb-3">Input Values</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Police Reports API (60% weight)</label>
                    <Input 
                      type="number" 
                      placeholder="Enter value" 
                      value={source1Value}
                      onChange={(e) => setSource1Value(e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-1 block">Public Survey Data (30% weight)</label>
                    <Input 
                      type="number" 
                      placeholder="Enter value" 
                      value={source2Value}
                      onChange={(e) => setSource2Value(e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-1 block">Social Media Analysis (10% weight)</label>
                    <Input 
                      type="number" 
                      placeholder="Enter value" 
                      value={source3Value}
                      onChange={(e) => setSource3Value(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center">
                <Button onClick={runTest}>
                  <Play className="h-4 w-4 mr-2" />
                  Run Test
                </Button>
              </div>
              
              {showResult && (
                <div className="bg-muted/30 p-4 rounded-md">
                  <h3 className="font-medium mb-3">Test Result</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-center">
                      <div className="w-32 h-32 rounded-full bg-blue-100 border-8 border-blue-500 flex items-center justify-center mb-4">
                        <span className="text-3xl font-bold text-blue-800">{testResult}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-center">
                      <Badge className={getResultBadgeColor()}>
                        {testLevel}
                      </Badge>
                    </div>
                    
                    <div className="bg-white p-3 rounded border">
                      <div className="text-sm font-medium mb-2">Calculation Breakdown</div>
                      <div className="space-y-1 font-mono text-xs">
                        <div>Police Reports API: <span className="font-medium">{source1Value}</span> × <span className="text-primary">0.6</span> = <span className="font-medium">{(parseFloat(source1Value) * 0.6).toFixed(1)}</span></div>
                        <div>Public Survey Data: <span className="font-medium">{source2Value}</span> × <span className="text-primary">0.3</span> = <span className="font-medium">{(parseFloat(source2Value) * 0.3).toFixed(1)}</span></div>
                        <div>Social Media Analysis: <span className="font-medium">{source3Value}</span> × <span className="text-primary">0.1</span> = <span className="font-medium">{(parseFloat(source3Value) * 0.1).toFixed(1)}</span></div>
                        <div className="mt-1 pt-1 border-t">
                          Final Score: <span className="font-medium">{testResult}</span> ⟶ <Badge className={getResultBadgeColor()}>{testLevel}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="sample" className="space-y-4">
              <div className="bg-muted/30 p-4 rounded-md">
                <h3 className="font-medium mb-3">Sample Datasets</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Select Dataset</label>
                    <Select defaultValue="average">
                      <SelectTrigger>
                        <SelectValue placeholder="Select dataset" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="average">Average City</SelectItem>
                        <SelectItem value="high">High Safety Example</SelectItem>
                        <SelectItem value="low">Low Safety Example</SelectItem>
                        <SelectItem value="incomplete">Incomplete Data</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="border rounded-md p-3 bg-white">
                    <h4 className="text-sm font-medium mb-2">Dataset Values</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Police Reports API:</span>
                        <span className="font-medium">78</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Public Survey Data:</span>
                        <span className="font-medium">65</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Social Media Analysis:</span>
                        <span className="font-medium">52</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center">
                <Button>
                  <Play className="h-4 w-4 mr-2" />
                  Run Test
                </Button>
              </div>
              
              <div className="bg-muted/30 p-4 rounded-md">
                <div className="text-sm text-center text-muted-foreground">
                  Run test to see results
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="batch" className="space-y-4">
              <div className="bg-muted/30 p-4 rounded-md">
                <h3 className="font-medium mb-3">Batch Test Configuration</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Input Format</label>
                    <Select defaultValue="json">
                      <SelectTrigger>
                        <SelectValue placeholder="Select format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="json">JSON</SelectItem>
                        <SelectItem value="csv">CSV</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-1 block">Test Data</label>
                    <Textarea 
                      className="font-mono min-h-[150px]"
                      placeholder='[
  {"source1": 78, "source2": 65, "source3": 52},
  {"source1": 85, "source2": 72, "source3": 60},
  {"source1": 65, "source2": 58, "source3": 42}
]'
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center">
                <Button>
                  <Play className="h-4 w-4 mr-2" />
                  Run Batch Test
                </Button>
              </div>
              
              <div className="bg-muted/30 p-4 rounded-md">
                <div className="text-sm text-center text-muted-foreground">
                  Run test to see results
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
        
        <DialogFooter className="flex justify-between">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Results
          </Button>
          <Button onClick={() => onOpenChange(false)}>
            <Save className="h-4 w-4 mr-2" />
            Save Settings
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
