
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, RefreshCw } from "lucide-react";

interface MetricCard {
  id: string;
  name: string;
  completion: number;
  trend: number;
  isPositive: boolean;
  lastUpdated: string;
  status: 'healthy' | 'warning' | 'critical';
}

const mockMetrics: MetricCard[] = [
  {
    id: '1',
    name: 'Overall Safety Index',
    completion: 89,
    trend: 5.2,
    isPositive: true,
    lastUpdated: '2h ago',
    status: 'healthy'
  },
  {
    id: '2',
    name: 'Street Harassment Rate',
    completion: 76,
    trend: -2.1,
    isPositive: true,
    lastUpdated: '1h ago',
    status: 'warning'
  },
  {
    id: '3',
    name: 'Public Transit Safety',
    completion: 94,
    trend: 3.8,
    isPositive: true,
    lastUpdated: '30m ago',
    status: 'healthy'
  },
  {
    id: '4',
    name: 'Emergency Response Time',
    completion: 67,
    trend: -1.5,
    isPositive: false,
    lastUpdated: '45m ago',
    status: 'critical'
  }
];

export const MetricsPanel: React.FC = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-green-100 text-green-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Safety Metrics Collection Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2">
          {mockMetrics.map((metric) => (
            <div key={metric.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">{metric.name}</h4>
                <Badge className={getStatusColor(metric.status)}>
                  {metric.status}
                </Badge>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>{metric.completion}% Complete</span>
                  <span className="text-muted-foreground">{metric.lastUpdated}</span>
                </div>
                <Progress 
                  value={metric.completion} 
                  className="h-2"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-sm">
                  {metric.isPositive ? (
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500" />
                  )}
                  <span className={metric.isPositive ? 'text-green-600' : 'text-red-600'}>
                    {Math.abs(metric.trend)}%
                  </span>
                </div>
                <Button variant="ghost" size="sm">
                  <RefreshCw className="h-3 w-3 mr-1" />
                  Update
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
