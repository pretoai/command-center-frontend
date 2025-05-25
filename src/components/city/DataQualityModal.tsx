
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Database,
  Target,
  Zap,
  Settings
} from "lucide-react";

interface DataQualityModalProps {
  isOpen: boolean;
  onClose: () => void;
  cityId: string;
  cityName: string;
}

export const DataQualityModal: React.FC<DataQualityModalProps> = ({
  isOpen,
  onClose,
  cityId,
  cityName
}) => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data quality metrics
  const qualityMetrics = {
    overall: 87,
    completeness: 92,
    accuracy: 85,
    timeliness: 89,
    consistency: 84
  };

  const trendData = [
    { date: '2024-01-01', quality: 82 },
    { date: '2024-01-08', quality: 85 },
    { date: '2024-01-15', quality: 87 },
    { date: '2024-01-22', quality: 89 },
    { date: '2024-01-29', quality: 87 }
  ];

  const metricBreakdown = [
    { metric: 'Crime Data', quality: 95, issues: 2, sources: 4 },
    { metric: 'Traffic Safety', quality: 88, issues: 5, sources: 3 },
    { metric: 'Emergency Response', quality: 82, issues: 8, sources: 2 },
    { metric: 'Public Transit', quality: 76, issues: 12, sources: 5 }
  ];

  const sourceQuality = [
    { name: 'Police API', value: 95, color: '#10b981' },
    { name: 'Traffic Sensors', value: 88, color: '#3b82f6' },
    { name: 'Social Media', value: 72, color: '#f59e0b' },
    { name: 'Citizen Reports', value: 68, color: '#ef4444' }
  ];

  const issues = [
    { id: '1', type: 'Missing Data', metric: 'Crime Data', severity: 'Medium', detected: '2 hours ago' },
    { id: '2', type: 'Outlier Values', metric: 'Traffic Safety', severity: 'High', detected: '4 hours ago' },
    { id: '3', type: 'Stale Data', metric: 'Emergency Response', severity: 'Low', detected: '1 day ago' }
  ];

  const getQualityColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getQualityBadge = (score: number) => {
    if (score >= 90) return <Badge className="bg-green-100 text-green-800">Excellent</Badge>;
    if (score >= 80) return <Badge className="bg-yellow-100 text-yellow-800">Good</Badge>;
    if (score >= 70) return <Badge className="bg-orange-100 text-orange-800">Fair</Badge>;
    return <Badge className="bg-red-100 text-red-800">Poor</Badge>;
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-6xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Data Quality Monitoring - {cityName}
          </DialogTitle>
          <DialogDescription>
            Monitor and analyze data quality metrics for this city
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="metrics">By Metric</TabsTrigger>
            <TabsTrigger value="sources">By Source</TabsTrigger>
            <TabsTrigger value="issues">Issues</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-5 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className={`text-3xl font-bold ${getQualityColor(qualityMetrics.overall)}`}>
                      {qualityMetrics.overall}%
                    </div>
                    <div className="text-sm text-muted-foreground">Overall Quality</div>
                    {getQualityBadge(qualityMetrics.overall)}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${getQualityColor(qualityMetrics.completeness)}`}>
                      {qualityMetrics.completeness}%
                    </div>
                    <div className="text-sm text-muted-foreground">Completeness</div>
                    <div className="flex items-center justify-center mt-1">
                      <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                      <span className="text-xs text-green-600">+2%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${getQualityColor(qualityMetrics.accuracy)}`}>
                      {qualityMetrics.accuracy}%
                    </div>
                    <div className="text-sm text-muted-foreground">Accuracy</div>
                    <div className="flex items-center justify-center mt-1">
                      <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                      <span className="text-xs text-red-600">-1%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${getQualityColor(qualityMetrics.timeliness)}`}>
                      {qualityMetrics.timeliness}%
                    </div>
                    <div className="text-sm text-muted-foreground">Timeliness</div>
                    <div className="flex items-center justify-center mt-1">
                      <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                      <span className="text-xs text-green-600">+3%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${getQualityColor(qualityMetrics.consistency)}`}>
                      {qualityMetrics.consistency}%
                    </div>
                    <div className="text-sm text-muted-foreground">Consistency</div>
                    <div className="flex items-center justify-center mt-1">
                      <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                      <span className="text-xs text-green-600">+1%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quality Trend (Last 30 Days)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis domain={[70, 100]} />
                      <Tooltip />
                      <Line 
                        type="monotone" 
                        dataKey="quality" 
                        stroke="#3b82f6" 
                        strokeWidth={2}
                        dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="metrics" className="space-y-4">
            <div className="space-y-4">
              {metricBreakdown.map((metric, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-semibold">{metric.metric}</h4>
                        <p className="text-sm text-muted-foreground">
                          {metric.sources} sources • {metric.issues} issues
                        </p>
                      </div>
                      <div className="text-right">
                        <div className={`text-2xl font-bold ${getQualityColor(metric.quality)}`}>
                          {metric.quality}%
                        </div>
                        {getQualityBadge(metric.quality)}
                      </div>
                    </div>
                    <Progress value={metric.quality} className="mb-2" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Quality Score</span>
                      <span>{metric.quality}% of 100%</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="sources" className="space-y-4">
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Source Quality Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={sourceQuality}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}%`}
                        >
                          {sourceQuality.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Source Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {sourceQuality.map((source, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{source.name}</span>
                          <span className={`font-bold ${getQualityColor(source.value)}`}>
                            {source.value}%
                          </span>
                        </div>
                        <Progress value={source.value} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="issues" className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Data Quality Issues</h3>
              <Button>
                <Settings className="h-4 w-4 mr-2" />
                Configure Alerts
              </Button>
            </div>

            <div className="space-y-3">
              {issues.map((issue) => (
                <Card key={issue.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${
                          issue.severity === 'High' ? 'bg-red-100 text-red-600' :
                          issue.severity === 'Medium' ? 'bg-yellow-100 text-yellow-600' :
                          'bg-blue-100 text-blue-600'
                        }`}>
                          {issue.severity === 'High' ? <AlertTriangle className="h-4 w-4" /> :
                           issue.severity === 'Medium' ? <Clock className="h-4 w-4" /> :
                           <CheckCircle className="h-4 w-4" />}
                        </div>
                        <div>
                          <h4 className="font-medium">{issue.type}</h4>
                          <p className="text-sm text-muted-foreground">
                            {issue.metric} • Detected {issue.detected}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={
                          issue.severity === 'High' ? 'destructive' :
                          issue.severity === 'Medium' ? 'default' :
                          'secondary'
                        }>
                          {issue.severity}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Target className="h-4 w-4 mr-2" />
                          Investigate
                        </Button>
                        <Button variant="outline" size="sm">
                          <Zap className="h-4 w-4 mr-2" />
                          Auto-Fix
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {issues.length === 0 && (
              <Card>
                <CardContent className="pt-6 text-center">
                  <CheckCircle className="h-12 w-12 mx-auto text-green-500 mb-4" />
                  <h4 className="font-medium mb-2">No Issues Found</h4>
                  <p className="text-sm text-muted-foreground">
                    All data quality checks are passing for this city.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button>
            <Database className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
