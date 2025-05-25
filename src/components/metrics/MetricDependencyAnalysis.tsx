
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Network, AlertTriangle, CheckCircle, ArrowDown, ArrowUp } from "lucide-react";

interface MetricDependencyAnalysisProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  metricId: string;
  metricName: string;
}

export const MetricDependencyAnalysis: React.FC<MetricDependencyAnalysisProps> = ({
  open,
  onOpenChange,
  metricId,
  metricName
}) => {
  const dependencies = {
    upstream: [
      { id: 'crime_rate', name: 'Crime Rate', impact: 'high', status: 'healthy' },
      { id: 'emergency_response', name: 'Emergency Response Time', impact: 'medium', status: 'warning' },
      { id: 'harassment_incidents', name: 'Harassment Incidents', impact: 'high', status: 'healthy' }
    ],
    downstream: [
      { id: 'neighborhood_safety', name: 'Neighborhood Safety Index', impact: 'high', status: 'healthy' },
      { id: 'real_estate_risk', name: 'Real Estate Risk Assessment', impact: 'medium', status: 'healthy' },
      { id: 'insurance_rates', name: 'Insurance Rate Calculator', impact: 'low', status: 'healthy' }
    ]
  };

  const dataSources = [
    { name: 'Police Database', reliability: 95, latency: '2 min', status: 'active' },
    { name: 'Emergency Services API', reliability: 88, latency: '5 min', status: 'active' },
    { name: 'Survey Platform', reliability: 92, latency: '1 hour', status: 'active' },
    { name: 'Social Media Feed', reliability: 76, latency: '10 min', status: 'warning' }
  ];

  const impactAnalysis = [
    { scenario: 'Police Database Outage', impact: 'High', affectedMetrics: 3, recommendation: 'Implement backup data source' },
    { scenario: 'Emergency API Delay', impact: 'Medium', affectedMetrics: 2, recommendation: 'Increase timeout threshold' },
    { scenario: 'Survey Data Gap', impact: 'Low', affectedMetrics: 1, recommendation: 'Use historical data interpolation' }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Network className="h-5 w-5" />
            Dependency Analysis - {metricName}
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="dependencies" className="flex-1">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dependencies">Dependencies</TabsTrigger>
            <TabsTrigger value="sources">Data Sources</TabsTrigger>
            <TabsTrigger value="impact">Impact Analysis</TabsTrigger>
            <TabsTrigger value="visualization">Network View</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[60vh] mt-4">
            <TabsContent value="dependencies" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ArrowDown className="h-4 w-4" />
                      Upstream Dependencies
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {dependencies.upstream.map((dep) => (
                      <div key={dep.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">{dep.name}</div>
                          <div className="text-sm text-muted-foreground">Impact: {dep.impact}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={dep.impact === 'high' ? 'destructive' : dep.impact === 'medium' ? 'default' : 'secondary'}>
                            {dep.impact}
                          </Badge>
                          {dep.status === 'healthy' ? 
                            <CheckCircle className="h-4 w-4 text-green-500" /> :
                            <AlertTriangle className="h-4 w-4 text-yellow-500" />
                          }
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ArrowUp className="h-4 w-4" />
                      Downstream Dependencies
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {dependencies.downstream.map((dep) => (
                      <div key={dep.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">{dep.name}</div>
                          <div className="text-sm text-muted-foreground">Impact: {dep.impact}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={dep.impact === 'high' ? 'destructive' : dep.impact === 'medium' ? 'default' : 'secondary'}>
                            {dep.impact}
                          </Badge>
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="sources" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Data Source Health</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {dataSources.map((source, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <div className="font-medium">{source.name}</div>
                          <div className="text-sm text-muted-foreground">Latency: {source.latency}</div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <div className="text-sm font-medium">{source.reliability}%</div>
                            <div className="text-xs text-muted-foreground">Reliability</div>
                          </div>
                          <Badge variant={source.status === 'active' ? 'default' : 'outline'}>
                            {source.status}
                          </Badge>
                          {source.status === 'active' ? 
                            <CheckCircle className="h-4 w-4 text-green-500" /> :
                            <AlertTriangle className="h-4 w-4 text-yellow-500" />
                          }
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="impact" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Failure Impact Scenarios</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {impactAnalysis.map((scenario, index) => (
                      <div key={index} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium">{scenario.scenario}</div>
                          <Badge variant={scenario.impact === 'High' ? 'destructive' : scenario.impact === 'Medium' ? 'default' : 'secondary'}>
                            {scenario.impact} Impact
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground mb-2">
                          Affects {scenario.affectedMetrics} downstream metrics
                        </div>
                        <div className="text-sm">
                          <strong>Recommendation:</strong> {scenario.recommendation}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="visualization" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Dependency Network Visualization</CardTitle>
                </CardHeader>
                <CardContent className="h-96 flex items-center justify-center bg-muted rounded-lg">
                  <div className="text-center text-muted-foreground">
                    <Network className="h-12 w-12 mx-auto mb-2" />
                    <div>Interactive dependency graph would be rendered here</div>
                    <div className="text-sm">Showing metric relationships and data flow</div>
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
