
import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { 
  BarChart, 
  LineChart, 
  TrendingUp, 
  Calculator, 
  Target,
  Zap,
  Brain,
  Activity
} from "lucide-react";
import { LineChart as RechartsLineChart, BarChart as RechartsBarChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';

interface AdvancedAnalyticsPanelProps {
  data: any[];
  onAnalysisComplete?: (results: any) => void;
}

export const AdvancedAnalyticsPanel = ({ data, onAnalysisComplete }: AdvancedAnalyticsPanelProps) => {
  const [selectedAnalysis, setSelectedAnalysis] = useState('correlation');
  const [parameters, setParameters] = useState({
    confidenceLevel: 95,
    sampleSize: 1000,
    iterations: 10000,
    significance: 0.05
  });
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<any>(null);

  const analysisTypes = [
    { id: 'correlation', name: 'Correlation Analysis', icon: TrendingUp },
    { id: 'regression', name: 'Regression Analysis', icon: Calculator },
    { id: 'clustering', name: 'Cluster Analysis', icon: Target },
    { id: 'timeseries', name: 'Time Series Analysis', icon: Activity },
    { id: 'anomaly', name: 'Anomaly Detection', icon: Zap },
    { id: 'ml', name: 'Machine Learning', icon: Brain }
  ];

  const runAnalysis = async () => {
    setIsRunning(true);
    
    // Simulate analysis
    setTimeout(() => {
      const mockResults = {
        correlation: {
          matrix: [
            ['Metric A', 'Metric B', 0.75],
            ['Metric A', 'Metric C', -0.42],
            ['Metric B', 'Metric C', 0.18]
          ],
          significance: 0.001,
          confidence: parameters.confidenceLevel
        }
      };
      
      setResults(mockResults);
      setIsRunning(false);
      onAnalysisComplete?.(mockResults);
    }, 2000);
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-4">Advanced Analytics</h3>
          
          <Tabs value={selectedAnalysis} onValueChange={setSelectedAnalysis}>
            <TabsList className="grid grid-cols-3 lg:grid-cols-6">
              {analysisTypes.map((type) => (
                <TabsTrigger key={type.id} value={type.id} className="flex items-center gap-1">
                  <type.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{type.name.split(' ')[0]}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="correlation" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Confidence Level (%)</Label>
                  <Slider
                    value={[parameters.confidenceLevel]}
                    onValueChange={([value]) => setParameters({...parameters, confidenceLevel: value})}
                    min={90}
                    max={99}
                    step={1}
                  />
                  <span className="text-sm text-muted-foreground">{parameters.confidenceLevel}%</span>
                </div>
                
                <div className="space-y-2">
                  <Label>Sample Size</Label>
                  <Input
                    type="number"
                    value={parameters.sampleSize}
                    onChange={(e) => setParameters({...parameters, sampleSize: parseInt(e.target.value)})}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Include Partial Correlations</Label>
                <Switch />
              </div>
            </TabsContent>

            <TabsContent value="regression" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Regression Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="linear">Linear Regression</SelectItem>
                      <SelectItem value="polynomial">Polynomial Regression</SelectItem>
                      <SelectItem value="logistic">Logistic Regression</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Cross-Validation Folds</Label>
                  <Input type="number" defaultValue="5" />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="clustering" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Algorithm</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select algorithm" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kmeans">K-Means</SelectItem>
                      <SelectItem value="hierarchical">Hierarchical</SelectItem>
                      <SelectItem value="dbscan">DBSCAN</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Number of Clusters</Label>
                  <Input type="number" defaultValue="3" />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="timeseries" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Forecast Period</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7d">7 Days</SelectItem>
                      <SelectItem value="30d">30 Days</SelectItem>
                      <SelectItem value="90d">90 Days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Seasonality</Label>
                  <Switch />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="anomaly" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Sensitivity</Label>
                  <Slider defaultValue={[50]} min={1} max={100} step={1} />
                </div>
                
                <div className="space-y-2">
                  <Label>Method</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="isolation">Isolation Forest</SelectItem>
                      <SelectItem value="statistical">Statistical</SelectItem>
                      <SelectItem value="zscore">Z-Score</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="ml" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Model Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select model" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="randomforest">Random Forest</SelectItem>
                      <SelectItem value="svm">Support Vector Machine</SelectItem>
                      <SelectItem value="neural">Neural Network</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Training Split (%)</Label>
                  <Slider defaultValue={[80]} min={50} max={90} step={5} />
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-between items-center mt-6">
            <div className="text-sm text-muted-foreground">
              {data.length} data points available for analysis
            </div>
            <Button onClick={runAnalysis} disabled={isRunning}>
              {isRunning ? 'Running Analysis...' : 'Run Analysis'}
            </Button>
          </div>

          {results && (
            <div className="mt-6 p-4 border rounded-lg">
              <h4 className="font-medium mb-3">Analysis Results</h4>
              <div className="space-y-2">
                <div className="text-sm">
                  <strong>Confidence Level:</strong> {results.correlation?.confidence}%
                </div>
                <div className="text-sm">
                  <strong>Statistical Significance:</strong> p &lt; {results.correlation?.significance}
                </div>
                <div className="mt-4">
                  <h5 className="font-medium mb-2">Correlation Matrix</h5>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-2">Metric 1</th>
                          <th className="text-left p-2">Metric 2</th>
                          <th className="text-left p-2">Correlation</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.correlation?.matrix.map((row: any[], index: number) => (
                          <tr key={index} className="border-b">
                            <td className="p-2">{row[0]}</td>
                            <td className="p-2">{row[1]}</td>
                            <td className="p-2 font-mono">{row[2]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};
