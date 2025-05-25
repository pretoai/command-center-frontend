
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart3, TrendingUp, Target, Zap, Download, Play } from "lucide-react";

export interface AdvancedAnalyticsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  data: any[];
}

export const AdvancedAnalyticsPanel: React.FC<AdvancedAnalyticsPanelProps> = ({
  isOpen,
  onClose,
  data
}) => {
  const [selectedAnalysis, setSelectedAnalysis] = useState('correlation');
  const [isRunning, setIsRunning] = useState(false);

  const runAnalysis = async () => {
    setIsRunning(true);
    // Simulate analysis
    setTimeout(() => {
      setIsRunning(false);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Advanced Analytics
          </CardTitle>
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={selectedAnalysis} onValueChange={setSelectedAnalysis}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="correlation">Correlation</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="anomalies">Anomalies</TabsTrigger>
            <TabsTrigger value="forecasting">Forecasting</TabsTrigger>
          </TabsList>
          
          <TabsContent value="correlation" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Correlation Analysis</h3>
              <Button onClick={runAnalysis} disabled={isRunning}>
                <Play className="h-4 w-4 mr-2" />
                {isRunning ? 'Running...' : 'Run Analysis'}
              </Button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Strong Correlations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Crime Rate - Street Lighting</span>
                      <Badge variant="destructive">-0.73</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Traffic Safety - Road Quality</span>
                      <Badge variant="default">0.68</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Emergency Response - Population Density</span>
                      <Badge variant="secondary">0.54</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Weak Correlations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Weather - Digital Safety</span>
                      <Badge variant="outline">0.12</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Cultural Events - Harassment</span>
                      <Badge variant="outline">-0.08</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="trends" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Trend Analysis</h3>
              <Select defaultValue="30d">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">7 Days</SelectItem>
                  <SelectItem value="30d">30 Days</SelectItem>
                  <SelectItem value="90d">90 Days</SelectItem>
                  <SelectItem value="1y">1 Year</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    Improving
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm">Street Harassment: -15%</div>
                    <div className="text-sm">Emergency Response: +12%</div>
                    <div className="text-sm">Transportation Safety: +8%</div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Stable</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm">Overall Safety: ±2%</div>
                    <div className="text-sm">Digital Safety: ±1%</div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-red-600">Declining</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm">Petty Crime: +5%</div>
                    <div className="text-sm">Health Safety: -3%</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="anomalies" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Anomaly Detection</h3>
              <Badge variant="destructive">3 Anomalies Found</Badge>
            </div>
            
            <div className="space-y-3">
              <Card className="border-red-200">
                <CardContent className="pt-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-red-900">Unusual Crime Spike</h4>
                      <p className="text-sm text-red-700">Downtown area showing 3x normal crime rate</p>
                      <p className="text-xs text-red-600 mt-1">Detected: 2 hours ago</p>
                    </div>
                    <Badge variant="destructive">Critical</Badge>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-orange-200">
                <CardContent className="pt-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-orange-900">Traffic Pattern Change</h4>
                      <p className="text-sm text-orange-700">Unexpected traffic flow in residential area</p>
                      <p className="text-xs text-orange-600 mt-1">Detected: 6 hours ago</p>
                    </div>
                    <Badge variant="secondary">Medium</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="forecasting" className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Predictive Forecasting</h3>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Forecast
              </Button>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-base">30-Day Safety Forecast</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Overall Safety Score</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Current: 76</span>
                      <Badge variant="default">Predicted: 78</Badge>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span>Crime Rate</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Current: 23</span>
                      <Badge variant="destructive">Predicted: 25</Badge>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span>Emergency Response</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Current: 4.2m</span>
                      <Badge variant="default">Predicted: 3.8m</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
