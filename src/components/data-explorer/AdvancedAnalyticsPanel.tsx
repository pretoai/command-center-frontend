
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterPlot, Scatter } from 'recharts';
import { Calculator, TrendingUp, BarChart3, Target, Zap } from "lucide-react";
import { DataPoint } from './DataExplorerLogic';

interface AdvancedAnalyticsPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: DataPoint[];
}

export const AdvancedAnalyticsPanel: React.FC<AdvancedAnalyticsPanelProps> = ({
  open,
  onOpenChange,
  data
}) => {
  const [analysisType, setAnalysisType] = useState('correlation');
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);

  const correlationData = [
    { metric1: 'Safety Index', metric2: 'Crime Rate', correlation: -0.85, strength: 'Strong Negative' },
    { metric1: 'Safety Index', metric2: 'Emergency Response', correlation: 0.72, strength: 'Strong Positive' },
    { metric1: 'Harassment Rate', metric2: 'Street Lighting', correlation: -0.63, strength: 'Moderate Negative' }
  ];

  const trendData = [
    { date: '2025-01', value: 78.5, trend: 2.3, prediction: 80.8 },
    { date: '2025-02', value: 79.1, trend: 2.1, prediction: 81.2 },
    { date: '2025-03', value: 80.2, trend: 1.8, prediction: 82.0 },
    { date: '2025-04', value: 81.1, trend: 1.5, prediction: 82.6 },
    { date: '2025-05', value: 82.3, trend: 1.2, prediction: 83.5 }
  ];

  const outlierData = [
    { city: 'New York', metric: 'Safety Index', value: 45.2, zscore: -3.2, flagged: true },
    { city: 'Tokyo', metric: 'Crime Rate', value: 2.1, zscore: -2.8, flagged: true },
    { city: 'London', metric: 'Emergency Response', value: 15.8, zscore: 3.1, flagged: true }
  ];

  const clusterData = [
    { name: 'High Safety Cities', count: 8, avgSafety: 85.2, cities: ['Tokyo', 'Singapore', 'Zurich'] },
    { name: 'Medium Safety Cities', count: 12, avgSafety: 72.1, cities: ['London', 'New York', 'Berlin'] },
    { name: 'Developing Cities', count: 6, avgSafety: 58.3, cities: ['Mumbai', 'Lagos', 'São Paulo'] }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Advanced Analytics Dashboard
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="correlation" className="flex-1">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="correlation">Correlation</TabsTrigger>
            <TabsTrigger value="trends">Trend Analysis</TabsTrigger>
            <TabsTrigger value="outliers">Outlier Detection</TabsTrigger>
            <TabsTrigger value="clustering">Clustering</TabsTrigger>
            <TabsTrigger value="predictions">Predictions</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[70vh] mt-4">
            <TabsContent value="correlation" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    Correlation Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {correlationData.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <div className="font-medium">{item.metric1} vs {item.metric2}</div>
                          <div className="text-sm text-muted-foreground">{item.strength}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={Math.abs(item.correlation) > 0.7 ? 'default' : 'secondary'}>
                            r = {item.correlation}
                          </Badge>
                          <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${item.correlation > 0 ? 'bg-green-500' : 'bg-red-500'}`}
                              style={{ width: `${Math.abs(item.correlation) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Correlation Matrix Heatmap</CardTitle>
                </CardHeader>
                <CardContent className="h-64 flex items-center justify-center bg-muted rounded-lg">
                  <div className="text-center text-muted-foreground">
                    <BarChart3 className="h-12 w-12 mx-auto mb-2" />
                    <div>Interactive correlation heatmap would be rendered here</div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="trends" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    Trend Analysis & Forecasting
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} name="Actual" />
                      <Line type="monotone" dataKey="prediction" stroke="#f59e0b" strokeDasharray="5 5" strokeWidth={2} name="Predicted" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Trend Direction</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="default" className="text-lg">
                      ↗ Upward
                    </Badge>
                    <div className="text-sm text-muted-foreground mt-2">
                      +2.1% monthly growth
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Volatility</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="secondary" className="text-lg">
                      Low
                    </Badge>
                    <div className="text-sm text-muted-foreground mt-2">
                      Standard deviation: 1.8
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Confidence</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="outline" className="text-lg">
                      87%
                    </Badge>
                    <div className="text-sm text-muted-foreground mt-2">
                      Prediction accuracy
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="outliers" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Outlier Detection Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {outlierData.map((outlier, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <div className="font-medium">{outlier.city}</div>
                          <div className="text-sm text-muted-foreground">
                            {outlier.metric}: {outlier.value}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="destructive">
                            Z-score: {outlier.zscore}
                          </Badge>
                          <Badge variant="outline">
                            Flagged
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Outlier Visualization</CardTitle>
                </CardHeader>
                <CardContent className="h-64 flex items-center justify-center bg-muted rounded-lg">
                  <div className="text-center text-muted-foreground">
                    <Target className="h-12 w-12 mx-auto mb-2" />
                    <div>Scatter plot with outliers highlighted would be rendered here</div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="clustering" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>City Clustering Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {clusterData.map((cluster, index) => (
                      <div key={index} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium">{cluster.name}</div>
                          <Badge variant="outline">{cluster.count} cities</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground mb-2">
                          Average Safety Score: {cluster.avgSafety}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {cluster.cities.map((city) => (
                            <Badge key={city} variant="secondary" className="text-xs">
                              {city}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="predictions" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-4 w-4" />
                    AI-Powered Predictions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg">
                      <div className="font-medium mb-2">Next Month Forecast</div>
                      <div className="text-2xl font-bold text-blue-600">83.5</div>
                      <div className="text-sm text-muted-foreground">+1.2 points predicted increase</div>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <div className="font-medium mb-2">Confidence Interval</div>
                      <div className="text-2xl font-bold text-green-600">82.1 - 84.9</div>
                      <div className="text-sm text-muted-foreground">95% confidence range</div>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="font-medium mb-2">Model Performance</div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Mean Absolute Error</span>
                        <Badge variant="outline">2.1%</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>R² Score</span>
                        <Badge variant="outline">0.92</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span>Training Accuracy</span>
                        <Badge variant="outline">94.3%</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </ScrollArea>
        </Tabs>

        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button>
            Export Analysis Report
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
