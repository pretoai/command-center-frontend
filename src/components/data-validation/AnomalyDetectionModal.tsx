
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertTriangle, TrendingUp, Target, Zap } from "lucide-react";

interface AnomalyDetectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemId: string;
}

export const AnomalyDetectionModal: React.FC<AnomalyDetectionModalProps> = ({
  isOpen,
  onClose,
  itemId
}) => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data for demonstration
  const anomalyData = {
    type: 'Statistical Outlier',
    confidence: 0.87,
    severity: 'High',
    detectionMethod: 'Z-Score Analysis',
    historicalTrend: [
      { date: '2024-01', value: 45, normal: true },
      { date: '2024-02', value: 48, normal: true },
      { date: '2024-03', value: 52, normal: true },
      { date: '2024-04', value: 47, normal: true },
      { date: '2024-05', value: 89, normal: false }, // Anomaly
    ],
    scatterData: [
      { x: 10, y: 45, normal: true },
      { x: 15, y: 48, normal: true },
      { x: 20, y: 52, normal: true },
      { x: 25, y: 47, normal: true },
      { x: 30, y: 89, normal: false },
    ]
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-500" />
            Anomaly Detection Analysis
          </DialogTitle>
          <DialogDescription>
            Detailed analysis of detected anomaly for item {itemId}
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="distribution">Distribution</TabsTrigger>
            <TabsTrigger value="actions">Actions</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-4 w-4 text-orange-600" />
                    <span className="font-medium text-orange-800">Anomaly Type</span>
                  </div>
                  <div className="text-sm text-orange-700">{anomalyData.type}</div>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                    <span className="font-medium text-red-800">Severity</span>
                  </div>
                  <Badge variant="destructive">{anomalyData.severity}</Badge>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-blue-600" />
                    <span className="font-medium text-blue-800">Confidence</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-700">
                    {(anomalyData.confidence * 100).toFixed(0)}%
                  </div>
                </div>

                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="h-4 w-4 text-purple-600" />
                    <span className="font-medium text-purple-800">Detection Method</span>
                  </div>
                  <div className="text-sm text-purple-700">{anomalyData.detectionMethod}</div>
                </div>
              </div>
            </div>

            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-medium mb-2">Key Findings</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Value significantly exceeds historical normal range</li>
                <li>• Pattern differs from seasonal expectations</li>
                <li>• No similar anomalies detected in neighboring areas</li>
                <li>• Source data appears valid with high confidence</li>
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-4">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={anomalyData.historicalTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#8884d8" 
                    strokeWidth={2}
                    dot={(props) => {
                      const { cx, cy, payload } = props;
                      return (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={4}
                          fill={payload.normal ? "#8884d8" : "#ef4444"}
                          stroke={payload.normal ? "#8884d8" : "#ef4444"}
                          strokeWidth={2}
                        />
                      );
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="text-sm text-muted-foreground">
              Historical trend showing normal values in blue and the detected anomaly in red.
            </div>
          </TabsContent>

          <TabsContent value="distribution" className="space-y-4">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart data={anomalyData.scatterData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="x" name="Time" />
                  <YAxis dataKey="y" name="Value" />
                  <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                  <Scatter dataKey="y" fill="#8884d8">
                    {anomalyData.scatterData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.normal ? "#8884d8" : "#ef4444"} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            <div className="text-sm text-muted-foreground">
              Distribution plot showing data points with the anomaly highlighted in red.
            </div>
          </TabsContent>

          <TabsContent value="actions" className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <Button variant="outline" className="justify-start">
                <Target className="h-4 w-4 mr-2" />
                Flag for Expert Review
              </Button>
              <Button variant="outline" className="justify-start">
                <TrendingUp className="h-4 w-4 mr-2" />
                Request Additional Data
              </Button>
              <Button variant="outline" className="justify-start">
                <Zap className="h-4 w-4 mr-2" />
                Run Advanced Analysis
              </Button>
              <Button variant="outline" className="justify-start">
                <AlertTriangle className="h-4 w-4 mr-2" />
                Create Monitoring Alert
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button>
            Apply Recommendations
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
