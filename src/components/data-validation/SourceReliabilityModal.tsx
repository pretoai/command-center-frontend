
import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SourceReliabilityModalProps {
  sourceName: string;
  isOpen: boolean;
  onClose: () => void;
}

export const SourceReliabilityModal: React.FC<SourceReliabilityModalProps> = ({
  sourceName,
  isOpen,
  onClose
}) => {
  // Mock data for source reliability
  const reliabilityHistory = [
    { month: 'Jan', score: 92 },
    { month: 'Feb', score: 94 },
    { month: 'Mar', score: 91 },
    { month: 'Apr', score: 87 },
    { month: 'May', score: 89 }
  ];
  
  const errorsByType = [
    { type: 'Missing Data', count: 12 },
    { type: 'Outliers', count: 8 },
    { type: 'Inconsistencies', count: 5 },
    { type: 'Formatting', count: 3 },
    { type: 'Duplicates', count: 2 }
  ];
  
  const sourceComparison = [
    { source: 'Primary API', accuracy: 89, latency: 1.2, freshness: 92 },
    { source: 'Secondary API', accuracy: 82, latency: 0.8, freshness: 78 },
    { source: 'Manual Input', accuracy: 95, latency: 24, freshness: 60 },
    { source: sourceName, accuracy: 87, latency: 2.1, freshness: 85 }
  ];
  
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Source Reliability Analysis: {sourceName}</DialogTitle>
          <DialogDescription>
            Detailed analysis of source data quality and reliability metrics
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-muted-foreground text-sm">Reliability Score</div>
                <div className="text-3xl font-bold mt-1">87/100</div>
                <Badge className={`mt-2 ${87 > 85 ? 'bg-green-500' : 'bg-yellow-500'}`}>
                  {87 > 85 ? 'Good' : 'Average'}
                </Badge>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-muted-foreground text-sm">Accuracy</div>
                <div className="text-3xl font-bold mt-1">89%</div>
                <div className="text-xs text-muted-foreground mt-1">
                  +2.3% from last month
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-muted-foreground text-sm">Avg. Latency</div>
                <div className="text-3xl font-bold mt-1">2.1h</div>
                <div className="text-xs text-muted-foreground mt-1">
                  -0.3h from last month
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-muted-foreground text-sm">Success Rate</div>
                <div className="text-3xl font-bold mt-1">94%</div>
                <div className="text-xs text-muted-foreground mt-1">
                  +1.5% from last month
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Historical Reliability</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={reliabilityHistory}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis domain={[60, 100]} />
                      <Tooltip />
                      <Line 
                        type="monotone" 
                        dataKey="score" 
                        stroke="#8884d8" 
                        strokeWidth={2}
                        dot={{ r: 5 }}
                        activeDot={{ r: 7 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Errors by Type</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={errorsByType}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="type" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Source Comparison</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Source</th>
                      <th className="text-left py-2">Accuracy</th>
                      <th className="text-left py-2">Avg. Latency (h)</th>
                      <th className="text-left py-2">Data Freshness</th>
                      <th className="text-left py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sourceComparison.map((source, index) => (
                      <tr key={index} className={`border-b ${source.source === sourceName ? 'bg-muted/30' : ''}`}>
                        <td className="py-2 font-medium">{source.source}</td>
                        <td className="py-2">{source.accuracy}%</td>
                        <td className="py-2">{source.latency}h</td>
                        <td className="py-2">{source.freshness}%</td>
                        <td className="py-2">
                          <Badge className={source.accuracy > 85 ? 'bg-green-500' : 'bg-yellow-500'}>
                            {source.accuracy > 85 ? 'Reliable' : 'Average'}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-4 p-3 bg-muted rounded-md text-sm">
                <h4 className="font-medium mb-2">Confidence Adjustment Recommendation</h4>
                <p>
                  Based on historical performance and error rates, we recommend a confidence 
                  level of <span className="font-medium">87%</span> for data from this source.
                  Consider implementing additional validation for outliers, which account for
                  25% of all errors.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <DialogFooter>
          <Button onClick={onClose}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
