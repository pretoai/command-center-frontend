
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { 
  TrendingUp, 
  BarChart3, 
  Calculator, 
  Download,
  Play,
  AlertTriangle
} from "lucide-react";
import { toast } from "sonner";

interface AdvancedAnalysisModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: any[];
}

export const AdvancedAnalysisModal: React.FC<AdvancedAnalysisModalProps> = ({
  open,
  onOpenChange,
  data
}) => {
  const [analysisType, setAnalysisType] = useState('trend');
  const [confidenceLevel, setConfidenceLevel] = useState('95');
  const [sampleSize, setSampleSize] = useState('1000');
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<any>(null);

  const runAnalysis = () => {
    setRunning(true);
    
    // Simulate analysis
    setTimeout(() => {
      setResults({
        trend: {
          direction: 'improving',
          strength: 0.75,
          significance: 0.001,
          forecast: [65, 68, 71, 74, 77]
        },
        correlation: {
          coefficient: 0.82,
          pValue: 0.003,
          significance: 'strong'
        },
        anomalies: [
          { date: '2025-05-10', value: 45, expected: 72, severity: 'high' },
          { date: '2025-05-15', value: 89, expected: 74, severity: 'medium' }
        ]
      });
      setRunning(false);
      toast.success("Analysis completed successfully");
    }, 2000);
  };

  const exportResults = () => {
    toast.success("Analysis results exported");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Advanced Statistical Analysis</DialogTitle>
          <DialogDescription>
            Perform advanced statistical analysis on your data
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="configuration" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="configuration">Configuration</TabsTrigger>
            <TabsTrigger value="results">Results</TabsTrigger>
            <TabsTrigger value="visualization">Visualization</TabsTrigger>
          </TabsList>

          <TabsContent value="configuration" className="space-y-4">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Analysis Type</Label>
                  <Select value={analysisType} onValueChange={setAnalysisType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select analysis type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="trend">Trend Analysis</SelectItem>
                      <SelectItem value="correlation">Correlation Analysis</SelectItem>
                      <SelectItem value="regression">Regression Analysis</SelectItem>
                      <SelectItem value="anomaly">Anomaly Detection</SelectItem>
                      <SelectItem value="clustering">Cluster Analysis</SelectItem>
                      <SelectItem value="forecast">Time Series Forecasting</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Confidence Level</Label>
                  <Select value={confidenceLevel} onValueChange={setConfidenceLevel}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="90">90%</SelectItem>
                      <SelectItem value="95">95%</SelectItem>
                      <SelectItem value="99">99%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Sample Size</Label>
                  <Input 
                    value={sampleSize} 
                    onChange={(e) => setSampleSize(e.target.value)}
                    placeholder="Enter sample size"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Additional Parameters</Label>
                  <div className="space-y-2">
                    {analysisType === 'trend' && (
                      <div className="grid grid-cols-2 gap-2">
                        <Input placeholder="Window size" />
                        <Input placeholder="Smoothing factor" />
                      </div>
                    )}
                    {analysisType === 'correlation' && (
                      <div className="space-y-2">
                        <Input placeholder="Correlation method" />
                        <Input placeholder="Lag periods" />
                      </div>
                    )}
                    {analysisType === 'anomaly' && (
                      <div className="grid grid-cols-2 gap-2">
                        <Input placeholder="Sensitivity" />
                        <Input placeholder="Threshold" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <h4 className="font-medium mb-2">Data Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Records:</span>
                      <span>{data.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Metrics:</span>
                      <span>{new Set(data.map(d => d.metric)).size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Cities:</span>
                      <span>{new Set(data.map(d => d.city)).size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Date Range:</span>
                      <span>30 days</span>
                    </div>
                  </div>
                </div>

                <div className="border rounded-lg p-4">
                  <h4 className="font-medium mb-2">Analysis Description</h4>
                  <p className="text-sm text-muted-foreground">
                    {analysisType === 'trend' && "Analyze patterns and trends in your data over time."}
                    {analysisType === 'correlation' && "Identify relationships between different metrics."}
                    {analysisType === 'regression' && "Build predictive models based on your data."}
                    {analysisType === 'anomaly' && "Detect unusual patterns or outliers in your data."}
                    {analysisType === 'clustering' && "Group similar data points together."}
                    {analysisType === 'forecast' && "Predict future values based on historical data."}
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button onClick={runAnalysis} disabled={running}>
                {running ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Running...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Run Analysis
                  </>
                )}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="results" className="space-y-4">
            {!results ? (
              <div className="text-center py-8">
                <Calculator className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Run analysis to see results</p>
              </div>
            ) : (
              <div className="space-y-6">
                {analysisType === 'trend' && results.trend && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium">Trend Analysis Results</h3>
                      <Badge 
                        variant={results.trend.direction === 'improving' ? 'default' : 'destructive'}
                      >
                        {results.trend.direction}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div className="border rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-green-600">
                          {(results.trend.strength * 100).toFixed(1)}%
                        </div>
                        <div className="text-sm text-muted-foreground">Trend Strength</div>
                      </div>
                      <div className="border rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold">
                          {results.trend.significance.toFixed(3)}
                        </div>
                        <div className="text-sm text-muted-foreground">P-Value</div>
                      </div>
                      <div className="border rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-blue-600">
                          {results.trend.forecast[results.trend.forecast.length - 1]}
                        </div>
                        <div className="text-sm text-muted-foreground">Forecast (30d)</div>
                      </div>
                    </div>
                  </div>
                )}

                {analysisType === 'anomaly' && results.anomalies && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Detected Anomalies</h3>
                    <div className="space-y-2">
                      {results.anomalies.map((anomaly: any, index: number) => (
                        <div key={index} className="border rounded-lg p-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <AlertTriangle className={`h-4 w-4 ${
                                anomaly.severity === 'high' ? 'text-red-500' : 'text-yellow-500'
                              }`} />
                              <span className="font-medium">{anomaly.date}</span>
                            </div>
                            <Badge variant={anomaly.severity === 'high' ? 'destructive' : 'secondary'}>
                              {anomaly.severity}
                            </Badge>
                          </div>
                          <div className="mt-2 text-sm text-muted-foreground">
                            Observed: {anomaly.value}, Expected: {anomaly.expected}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="visualization" className="space-y-4">
            {!results ? (
              <div className="text-center py-8">
                <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Run analysis to see visualizations</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-medium">Analysis Visualization</h3>
                  <Button variant="outline" size="sm" onClick={exportResults}>
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
                
                <div className="border rounded-lg p-4 h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[
                      { name: 'Jan', value: 65, forecast: null },
                      { name: 'Feb', value: 68, forecast: null },
                      { name: 'Mar', value: 72, forecast: null },
                      { name: 'Apr', value: 69, forecast: null },
                      { name: 'May', value: 74, forecast: null },
                      { name: 'Jun', value: null, forecast: 77 },
                      { name: 'Jul', value: null, forecast: 80 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#8884d8" 
                        strokeWidth={2}
                        name="Actual"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="forecast" 
                        stroke="#82ca9d" 
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        name="Forecast"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
