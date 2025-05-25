
import React from 'react';
import { Button } from "@/components/ui/button";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Play, CheckCircle, XCircle, Clock } from "lucide-react";
import { Metric } from '@/types/metric';

interface MetricTestingInterfaceProps {
  metric: Metric | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface TestResult {
  id: string;
  input: any;
  output: any;
  status: 'success' | 'error' | 'running';
  duration: number;
  timestamp: string;
  error?: string;
}

export const MetricTestingInterface: React.FC<MetricTestingInterfaceProps> = ({
  metric,
  open,
  onOpenChange
}) => {
  const [testInput, setTestInput] = React.useState('');
  const [testResults, setTestResults] = React.useState<TestResult[]>([]);
  const [isRunning, setIsRunning] = React.useState(false);

  const runTest = async () => {
    if (!metric || !testInput.trim()) return;

    setIsRunning(true);
    const startTime = Date.now();
    
    try {
      // Parse test input
      const input = JSON.parse(testInput);
      
      // Simulate test execution
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
      
      // Mock calculation result
      const output = {
        score: Math.floor(Math.random() * 100),
        confidence: Math.floor(Math.random() * 100),
        breakdown: {
          source1: Math.floor(Math.random() * 100),
          source2: Math.floor(Math.random() * 100),
          source3: Math.floor(Math.random() * 100),
        }
      };

      const result: TestResult = {
        id: Date.now().toString(),
        input,
        output,
        status: 'success',
        duration: Date.now() - startTime,
        timestamp: new Date().toISOString()
      };

      setTestResults(prev => [result, ...prev]);
    } catch (error) {
      const result: TestResult = {
        id: Date.now().toString(),
        input: testInput,
        output: null,
        status: 'error',
        duration: Date.now() - startTime,
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error'
      };

      setTestResults(prev => [result, ...prev]);
    } finally {
      setIsRunning(false);
    }
  };

  const clearResults = () => {
    setTestResults([]);
  };

  const getStatusIcon = (status: TestResult['status']) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'running':
        return <Clock className="h-4 w-4 text-yellow-500" />;
    }
  };

  if (!metric) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>Test Metric: {metric.name}</DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue="test" className="h-full">
          <TabsList>
            <TabsTrigger value="test">Run Test</TabsTrigger>
            <TabsTrigger value="results">Results ({testResults.length})</TabsTrigger>
            <TabsTrigger value="config">Configuration</TabsTrigger>
          </TabsList>
          
          <TabsContent value="test" className="space-y-4">
            <div>
              <Label htmlFor="testInput">Test Input (JSON)</Label>
              <Textarea
                id="testInput"
                placeholder={`{
  "sources": {
    "police_api": 75,
    "survey_data": 82,
    "incident_reports": 68
  },
  "location": "downtown",
  "timeframe": "2024-01"
}`}
                value={testInput}
                onChange={(e) => setTestInput(e.target.value)}
                className="min-h-[200px] font-mono"
              />
            </div>
            
            <div className="flex gap-2">
              <Button onClick={runTest} disabled={isRunning || !testInput.trim()}>
                {isRunning ? (
                  <>
                    <Clock className="mr-2 h-4 w-4 animate-spin" />
                    Running...
                  </>
                ) : (
                  <>
                    <Play className="mr-2 h-4 w-4" />
                    Run Test
                  </>
                )}
              </Button>
              <Button variant="outline" onClick={clearResults}>
                Clear Results
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="results">
            <ScrollArea className="h-96">
              <div className="space-y-4">
                {testResults.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No test results yet. Run a test to see results here.
                  </p>
                ) : (
                  testResults.map((result) => (
                    <Card key={result.id}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(result.status)}
                            <span className="font-medium">
                              Test {result.id}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>{result.duration}ms</span>
                            <span>{new Date(result.timestamp).toLocaleTimeString()}</span>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        {result.status === 'error' ? (
                          <div className="text-red-600">
                            <p className="font-medium">Error:</p>
                            <p className="text-sm">{result.error}</p>
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label className="text-sm font-medium">Input</Label>
                              <pre className="text-xs bg-gray-50 p-2 rounded mt-1">
                                {JSON.stringify(result.input, null, 2)}
                              </pre>
                            </div>
                            <div>
                              <Label className="text-sm font-medium">Output</Label>
                              <pre className="text-xs bg-gray-50 p-2 rounded mt-1">
                                {JSON.stringify(result.output, null, 2)}
                              </pre>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </ScrollArea>
          </TabsContent>
          
          <TabsContent value="config">
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Metric Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium">Name</Label>
                      <p className="text-sm">{metric.name}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Category</Label>
                      <p className="text-sm">{metric.category}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Data Type</Label>
                      <p className="text-sm capitalize">{metric.dataType}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Priority</Label>
                      <Badge variant="outline">{metric.priority}</Badge>
                    </div>
                  </div>
                  
                  {metric.formula && (
                    <div>
                      <Label className="text-sm font-medium">Formula</Label>
                      <pre className="text-xs bg-gray-50 p-2 rounded mt-1">
                        {metric.formula}
                      </pre>
                    </div>
                  )}
                  
                  <div>
                    <Label className="text-sm font-medium">Data Sources</Label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {metric.sources.map((source, index) => (
                        <Badge key={index} variant="outline">{source}</Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
