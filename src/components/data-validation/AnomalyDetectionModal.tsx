
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterPlot, Scatter } from 'recharts';
import { TrendingUp, AlertTriangle, Target, Brain } from "lucide-react";

interface AnomalyDetectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  dataType: string;
  location: string;
}

export const AnomalyDetectionModal: React.FC<AnomalyDetectionModalProps> = ({
  isOpen,
  onClose,
  dataType,
  location
}) => {
  // Mock anomaly detection data
  const anomalyData = {
    detectionMethod: 'Statistical Analysis + ML Model',
    confidenceScore: 87.3,
    anomalyType: 'Sudden Spike',
    deviationMagnitude: 145,
    historicalData: [
      { date: '2025-05-01', value: 42, normal: true },
      { date: '2025-05-02', value: 38, normal: true },
      { date: '2025-05-03', value: 45, normal: true },
      { date: '2025-05-04', value: 41, normal: true },
      { date: '2025-05-05', value: 44, normal: true },
      { date: '2025-05-06', value: 39, normal: true },
      { date: '2025-05-07', value: 43, normal: true },
      { date: '2025-05-08', value: 87, normal: false }, // Anomaly
    ],
    statisticalAnalysis: {
      mean: 42.1,
      standardDeviation: 2.3,
      zScore: 4.8,
      percentile: 99.2,
      outlierThreshold: 50.2
    },
    similarAnomalies: [
      { date: '2024-12-15', value: 89, context: 'Holiday shopping increase', resolved: true },
      { date: '2024-08-22', value: 76, context: 'Summer festival weekend', resolved: true },
      { date: '2024-03-10', value: 82, context: 'Data collection error', resolved: false }
    ],
    contributingFactors: [
      { factor: 'Weather Event', probability: 0.23, description: 'Heavy rain reported in area' },
      { factor: 'Special Event', probability: 0.45, description: 'Concert at nearby venue' },
      { factor: 'Data Collection Error', probability: 0.15, description: 'Possible double counting' },
      { factor: 'Policy Change', probability: 0.08, description: 'New enforcement policy' },
      { factor: 'Seasonal Pattern', probability: 0.09, description: 'Unusual for time of year' }
    ]
  };

  const getAnomalyTypeColor = (type: string) => {
    switch (type) {
      case 'Sudden Spike': return 'bg-red-500';
      case 'Gradual Increase': return 'bg-orange-500';
      case 'Sudden Drop': return 'bg-blue-500';
      case 'Seasonal Anomaly': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getConfidenceColor = (score: number) => {
    if (score > 80) return 'text-red-600';
    if (score > 60) return 'text-orange-600';
    return 'text-yellow-600';
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Anomaly Detection Analysis
          </DialogTitle>
          <DialogDescription>
            {dataType} anomaly detected in {location}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-sm text-muted-foreground">Detection Method</div>
              <div className="font-medium mt-1">{anomalyData.detectionMethod}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-sm text-muted-foreground">Confidence</div>
              <div className={`text-2xl font-bold ${getConfidenceColor(anomalyData.confidenceScore)}`}>
                {anomalyData.confidenceScore}%
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-sm text-muted-foreground">Anomaly Type</div>
              <Badge className={getAnomalyTypeColor(anomalyData.anomalyType)}>
                {anomalyData.anomalyType}
              </Badge>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-sm text-muted-foreground">Deviation</div>
              <div className="text-2xl font-bold text-red-600">+{anomalyData.deviationMagnitude}%</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="visualization" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="visualization">Visualization</TabsTrigger>
            <TabsTrigger value="statistics">Statistics</TabsTrigger>
            <TabsTrigger value="factors">Contributing Factors</TabsTrigger>
            <TabsTrigger value="similar">Similar Cases</TabsTrigger>
          </TabsList>

          <TabsContent value="visualization" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Historical Data with Anomaly</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={anomalyData.historicalData}>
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
                              r={payload.normal ? 4 : 8}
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
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="statistics" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Statistical Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Mean</span>
                    <span className="font-medium">{anomalyData.statisticalAnalysis.mean}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Standard Deviation</span>
                    <span className="font-medium">{anomalyData.statisticalAnalysis.standardDeviation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Z-Score</span>
                    <span className="font-medium text-red-600">{anomalyData.statisticalAnalysis.zScore}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Percentile</span>
                    <span className="font-medium">{anomalyData.statisticalAnalysis.percentile}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Outlier Threshold</span>
                    <span className="font-medium">{anomalyData.statisticalAnalysis.outlierThreshold}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Anomaly Scoring</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Statistical Significance</span>
                      <span>92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Pattern Deviation</span>
                      <span>88%</span>
                    </div>
                    <Progress value={88} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Context Correlation</span>
                      <span>74%</span>
                    </div>
                    <Progress value={74} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>ML Model Confidence</span>
                      <span>85%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="factors" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Contributing Factors Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {anomalyData.contributingFactors
                    .sort((a, b) => b.probability - a.probability)
                    .map((factor, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div className="font-medium">{factor.factor}</div>
                          <Badge variant="outline">
                            {(factor.probability * 100).toFixed(0)}% likely
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground mb-2">
                          {factor.description}
                        </div>
                        <Progress value={factor.probability * 100} className="h-2" />
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="similar" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Similar Historical Anomalies</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {anomalyData.similarAnomalies.map((anomaly, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-medium">{anomaly.date}</div>
                          <div className="text-sm text-muted-foreground">Value: {anomaly.value}</div>
                        </div>
                        <Badge variant={anomaly.resolved ? 'default' : 'destructive'}>
                          {anomaly.resolved ? 'Resolved' : 'Unresolved'}
                        </Badge>
                      </div>
                      <div className="text-sm">{anomaly.context}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Close Analysis
          </Button>
          <Button>
            Accept Anomaly
          </Button>
          <Button variant="destructive">
            Flag as False Positive
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
