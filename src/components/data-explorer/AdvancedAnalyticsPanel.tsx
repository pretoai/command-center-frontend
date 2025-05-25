
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  Calculator, 
  TrendingUp, 
  BarChart3, 
  PieChart as PieChartIcon,
  Scatter as ScatterIcon,
  Activity,
  Target,
  Zap
} from "lucide-react";
import { toast } from "sonner";

interface AdvancedAnalyticsPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: any[];
}

export const AdvancedAnalyticsPanel: React.FC<AdvancedAnalyticsPanelProps> = ({
  open,
  onOpenChange,
  data
}) => {
  const [analysisType, setAnalysisType] = useState('statistical');
  const [selectedMetric, setSelectedMetric] = useState('');
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const runAnalysis = async () => {
    setLoading(true);
    
    // Simulate analysis processing
    setTimeout(() => {
      const mockResults = {
        mean: 75.4,
        median: 73.2,
        standardDeviation: 12.8,
        variance: 163.84,
        correlation: 0.72,
        trend: 'upward',
        forecast: [
          { period: 'Next Week', value: 76.2 },
          { period: 'Next Month', value: 78.1 },
          { period: 'Next Quarter', value: 81.5 }
        ]
      };
      
      setResults(mockResults);
      setLoading(false);
      toast.success("Analysis completed successfully");
    }, 2000);
  };

  const sampleData = [
    { name: 'Jan', value: 65 },
    { name: 'Feb', value: 68 },
    { name: 'Mar', value: 72 },
    { name: 'Apr', value: 75 },
    { name: 'May', value: 73 },
    { name: 'Jun', value: 78 }
  ];

  const pieData = [
    { name: 'Safe', value: 65, fill: '#10b981' },
    { name: 'Moderate', value: 25, fill: '#f59e0b' },
    { name: 'Unsafe', value: 10, fill: '#ef4444' }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Advanced Analytics Panel
          </DialogTitle>
          <DialogDescription>
            Perform advanced statistical analysis and predictive modeling on your data
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="statistical" className="flex-1">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="statistical">Statistical Analysis</TabsTrigger>
            <TabsTrigger value="correlation">Correlation Analysis</TabsTrigger>
            <TabsTrigger value="forecasting">Forecasting</TabsTrigger>
            <TabsTrigger value="clustering">Clustering</TabsTrigger>
          </TabsList>
          
          <ScrollArea className="h-[calc(80vh-120px)] mt-4">
            <TabsContent value="statistical" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <Card className="lg:col-span-1">
                  <CardHeader>
                    <CardTitle className="text-lg">Configuration</CardTitle>
                    <CardDescription>Set up your analysis parameters</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="metric">Select Metric</Label>
                      <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose metric" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="safety_score">Safety Score</SelectItem>
                          <SelectItem value="crime_rate">Crime Rate</SelectItem>
                          <SelectItem value="harassment_level">Harassment Level</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label htmlFor="analysis-type">Analysis Type</Label>
                      <Select value={analysisType} onValueChange={setAnalysisType}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="descriptive">Descriptive Statistics</SelectItem>
                          <SelectItem value="distribution">Distribution Analysis</SelectItem>
                          <SelectItem value="outlier">Outlier Detection</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <Button 
                      onClick={runAnalysis} 
                      disabled={loading || !selectedMetric}
                      className="w-full"
                    >
                      {loading ? 'Analyzing...' : 'Run Analysis'}
                    </Button>
                  </CardContent>
                </Card>
                
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-lg">Results</CardTitle>
                    <CardDescription>Statistical analysis results</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {results ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-4 bg-muted rounded-lg">
                            <div className="text-2xl font-bold text-primary">{results.mean}</div>
                            <div className="text-sm text-muted-foreground">Mean</div>
                          </div>
                          <div className="text-center p-4 bg-muted rounded-lg">
                            <div className="text-2xl font-bold text-primary">{results.median}</div>
                            <div className="text-sm text-muted-foreground">Median</div>
                          </div>
                          <div className="text-center p-4 bg-muted rounded-lg">
                            <div className="text-2xl font-bold text-primary">{results.standardDeviation}</div>
                            <div className="text-sm text-muted-foreground">Std Deviation</div>
                          </div>
                          <div className="text-center p-4 bg-muted rounded-lg">
                            <div className="text-2xl font-bold text-primary">{results.variance}</div>
                            <div className="text-sm text-muted-foreground">Variance</div>
                          </div>
                        </div>
                        
                        <ResponsiveContainer width="100%" height={200}>
                          <LineChart data={sampleData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        Configure and run analysis to see results
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="correlation" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Correlation Matrix
                  </CardTitle>
                  <CardDescription>
                    Analyze relationships between different safety metrics
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <ResponsiveContainer width="100%" height={300}>
                      <ScatterChart data={sampleData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Scatter dataKey="value" fill="#2563eb" />
                      </ScatterChart>
                    </ResponsiveContainer>
                    
                    <div className="space-y-4">
                      <h4 className="font-semibold">Correlation Coefficients</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Safety Score vs Crime Rate</span>
                          <Badge variant="destructive">-0.87</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Harassment vs Transportation</span>
                          <Badge variant="secondary">0.45</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Digital vs Physical Safety</span>
                          <Badge variant="default">0.72</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="forecasting" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Predictive Forecasting
                  </CardTitle>
                  <CardDescription>
                    Generate forecasts based on historical trends
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={sampleData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                    
                    <div className="space-y-4">
                      <h4 className="font-semibold">Forecast Results</h4>
                      {results?.forecast?.map((item: any, index: number) => (
                        <div key={index} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                          <span>{item.period}</span>
                          <Badge variant="outline">{item.value}</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="clustering" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Cluster Analysis
                  </CardTitle>
                  <CardDescription>
                    Identify patterns and group similar data points
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="value"
                          label
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    
                    <div className="space-y-4">
                      <h4 className="font-semibold">Cluster Distribution</h4>
                      <div className="space-y-2">
                        {pieData.map((cluster, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-4 h-4 rounded-full" 
                                style={{ backgroundColor: cluster.fill }}
                              />
                              <span>{cluster.name}</span>
                            </div>
                            <Badge variant="outline">{cluster.value}%</Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </ScrollArea>
        </Tabs>
        
        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={() => toast.success("Analysis exported successfully")}>
            Export Results
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
