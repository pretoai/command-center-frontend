
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { GitBranch, TrendingUp, AlertTriangle, CheckCircle, Clock } from "lucide-react";

interface MetricVersionComparisonProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  metricId: string;
  metricName: string;
}

export const MetricVersionComparison: React.FC<MetricVersionComparisonProps> = ({
  open,
  onOpenChange,
  metricId,
  metricName
}) => {
  const [selectedVersions, setSelectedVersions] = useState(['2.3', '2.2']);

  const versions = [
    {
      version: '2.3',
      date: '2025-05-01',
      changes: 'Updated algorithm weights, improved outlier detection',
      accuracy: 92,
      performance: 'Excellent',
      status: 'current'
    },
    {
      version: '2.2',
      date: '2025-04-15',
      changes: 'Added seasonal adjustment, bug fixes',
      accuracy: 89,
      performance: 'Good',
      status: 'stable'
    },
    {
      version: '2.1',
      date: '2025-03-20',
      changes: 'New data sources integration',
      accuracy: 87,
      performance: 'Good',
      status: 'deprecated'
    }
  ];

  const comparisonData = [
    { metric: 'Accuracy Score', v23: 92, v22: 89, v21: 87 },
    { metric: 'Data Coverage', v23: 95, v22: 92, v21: 88 },
    { metric: 'Processing Speed', v23: 88, v22: 85, v21: 82 },
    { metric: 'Error Rate', v23: 2.1, v22: 3.2, v21: 4.1 }
  ];

  const performanceData = [
    { date: '2025-04-01', v23: 91, v22: 87 },
    { date: '2025-04-08', v23: 92, v22: 88 },
    { date: '2025-04-15', v23: 93, v22: 89 },
    { date: '2025-04-22', v23: 92, v22: 88 },
    { date: '2025-04-29', v23: 94, v22: 90 }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <GitBranch className="h-5 w-5" />
            Version Comparison - {metricName}
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="overview" className="flex-1">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="changes">Change History</TabsTrigger>
            <TabsTrigger value="impact">Impact Analysis</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[70vh] mt-4">
            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {versions.map((version) => (
                  <Card key={version.version} className={`${version.status === 'current' ? 'ring-2 ring-primary' : ''}`}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">Version {version.version}</CardTitle>
                        <Badge variant={
                          version.status === 'current' ? 'default' : 
                          version.status === 'stable' ? 'secondary' : 'outline'
                        }>
                          {version.status === 'current' ? <CheckCircle className="h-3 w-3 mr-1" /> : 
                           version.status === 'stable' ? <Clock className="h-3 w-3 mr-1" /> :
                           <AlertTriangle className="h-3 w-3 mr-1" />}
                          {version.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="text-sm text-muted-foreground">{version.date}</div>
                      <div className="text-sm">{version.changes}</div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Accuracy</span>
                          <Badge variant="outline">{version.accuracy}%</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Performance</span>
                          <Badge variant="outline">{version.performance}</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Version Comparison Matrix</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={comparisonData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="metric" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="v23" fill="#3b82f6" name="Version 2.3" />
                      <Bar dataKey="v22" fill="#10b981" name="Version 2.2" />
                      <Bar dataKey="v21" fill="#f59e0b" name="Version 2.1" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    Performance Trend Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis domain={[80, 100]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="v23" stroke="#3b82f6" strokeWidth={2} name="Version 2.3" />
                      <Line type="monotone" dataKey="v22" stroke="#10b981" strokeWidth={2} name="Version 2.2" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Accuracy Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Version</TableHead>
                          <TableHead>Accuracy</TableHead>
                          <TableHead>Precision</TableHead>
                          <TableHead>Recall</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell>2.3</TableCell>
                          <TableCell>92%</TableCell>
                          <TableCell>89%</TableCell>
                          <TableCell>94%</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>2.2</TableCell>
                          <TableCell>89%</TableCell>
                          <TableCell>86%</TableCell>
                          <TableCell>91%</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>2.1</TableCell>
                          <TableCell>87%</TableCell>
                          <TableCell>84%</TableCell>
                          <TableCell>89%</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Performance Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Version</TableHead>
                          <TableHead>Speed (ms)</TableHead>
                          <TableHead>Memory (MB)</TableHead>
                          <TableHead>CPU (%)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell>2.3</TableCell>
                          <TableCell>245</TableCell>
                          <TableCell>128</TableCell>
                          <TableCell>12</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>2.2</TableCell>
                          <TableCell>289</TableCell>
                          <TableCell>142</TableCell>
                          <TableCell>15</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>2.1</TableCell>
                          <TableCell>315</TableCell>
                          <TableCell>156</TableCell>
                          <TableCell>18</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="changes" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Detailed Change History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {versions.map((version) => (
                      <div key={version.version} className="border-l-2 border-muted pl-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">v{version.version}</Badge>
                          <span className="text-sm text-muted-foreground">{version.date}</span>
                        </div>
                        <div className="text-sm mb-2">{version.changes}</div>
                        <div className="text-xs text-muted-foreground">
                          Algorithm changes, performance improvements, bug fixes
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="impact" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle>City Impact Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>New York</span>
                        <Badge variant="outline">+3.2% accuracy</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>London</span>
                        <Badge variant="outline">+2.8% accuracy</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Tokyo</span>
                        <Badge variant="outline">+4.1% accuracy</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Data Source Impact</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>Police API</span>
                        <Badge variant="outline">Improved</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Survey Data</span>
                        <Badge variant="outline">Stable</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Social Media</span>
                        <Badge variant="outline">Enhanced</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </ScrollArea>
        </Tabs>

        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button>
            Export Comparison Report
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
