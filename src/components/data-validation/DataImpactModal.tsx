
import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, ArrowRight, Map } from "lucide-react";

interface DataImpactModalProps {
  dataType: string;
  location: string;
  oldValue?: number;
  newValue?: number;
  isOpen: boolean;
  onClose: () => void;
}

export const DataImpactModal: React.FC<DataImpactModalProps> = ({
  dataType,
  location,
  oldValue,
  newValue,
  isOpen,
  onClose
}) => {
  // Mock data for impact analysis
  const impactedMetrics = [
    { name: "Overall Safety Score", oldValue: 78, newValue: 75, change: -3 },
    { name: "Neighborhood Trust", oldValue: 82, newValue: 79, change: -3 },
    { name: "Public Perception", oldValue: 71, newValue: 68, change: -3 },
    { name: "Emergency Response", oldValue: 85, newValue: 85, change: 0 },
    { name: "Insurance Risk", oldValue: 65, newValue: 68, change: +3 }
  ];

  const affectedAreas = [
    { name: "Downtown", distance: "0 mi", impact: "Direct", change: "High" },
    { name: "Midtown", distance: "1.2 mi", impact: "Moderate", change: "Medium" },
    { name: "Westside", distance: "2.5 mi", impact: "Low", change: "Low" },
    { name: "Northside", distance: "3.1 mi", impact: "Minimal", change: "Low" }
  ];

  const timeSeriesData = [
    { month: 'Jan', safetyScore: 76 },
    { month: 'Feb', safetyScore: 77 },
    { month: 'Mar', safetyScore: 75 },
    { month: 'Apr', safetyScore: 78 },
    { month: 'May', safetyScore: 76 },
    { month: 'Jun', safetyScore: oldValue ? oldValue * 0.90 : 75 },
    { month: 'Jul', safetyScore: oldValue ? oldValue * 0.95 : 76 },
    { month: 'Aug', safetyScore: oldValue || 77 },
    { month: 'Sep', safetyScore: newValue || 74, projected: true }
  ];

  const percentChange = oldValue && newValue 
    ? ((newValue - oldValue) / oldValue * 100).toFixed(1)
    : "N/A";

  const getImpactLevel = (change: number) => {
    const absChange = Math.abs(change);
    if (absChange >= 5) return "High";
    if (absChange >= 2) return "Medium";
    return "Low";
  };

  const getImpactColor = (change: number) => {
    if (change > 0) return "text-green-600";
    if (change < 0) return "text-red-600";
    return "text-gray-600";
  };

  const overallImpact = oldValue && newValue && Math.abs(newValue - oldValue) > 5 
    ? "Significant" 
    : oldValue && newValue && Math.abs(newValue - oldValue) > 2
      ? "Moderate"
      : "Minor";

  // Safe location splitting with null checks
  const locationFirstPart = location ? location.split(',')[0] : 'Unknown Location';
  
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Data Impact Analysis: {dataType}</DialogTitle>
          <DialogDescription>
            Analysis of how this change impacts safety metrics and related data
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="text-muted-foreground text-sm mb-1">Location</div>
                <div className="text-lg font-medium">{location || 'Unknown Location'}</div>
                <div className="text-muted-foreground text-sm mt-3 mb-1">Data Type</div>
                <div className="text-lg font-medium">{dataType}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="text-muted-foreground text-sm mb-1">Value Change</div>
                <div className="flex justify-between items-center">
                  <div className="text-lg font-medium">{oldValue}</div>
                  <ArrowRight className="mx-2 text-muted-foreground" />
                  <div className="text-lg font-medium">{newValue}</div>
                </div>
                <div className="text-sm mt-2">
                  <span className={percentChange.startsWith('-') ? "text-red-600" : "text-green-600"}>
                    {percentChange.startsWith('-') ? '' : '+'}{percentChange}%
                  </span>
                  <span className="text-muted-foreground ml-2">change</span>
                </div>
                <div className="mt-3">
                  <Badge 
                    className={
                      overallImpact === "Significant" ? "bg-red-500" : 
                      overallImpact === "Moderate" ? "bg-yellow-500" : "bg-green-500"
                    }
                  >
                    {overallImpact} Impact
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Projected Effect Over Time</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={timeSeriesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[
                      Math.floor((Math.min(...timeSeriesData.map(d => d.safetyScore)) * 0.95)), 
                      Math.ceil((Math.max(...timeSeriesData.map(d => d.safetyScore)) * 1.05))
                    ]} />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="safetyScore" 
                      stroke="#8884d8" 
                      fill="#8884d8" 
                      fillOpacity={0.3}
                    />
                    {newValue && (
                      <Line 
                        type="monotone" 
                        dataKey="projected" 
                        stroke="#ff7300" 
                        strokeDasharray="5 5" 
                        activeDot={{ r: 8 }} 
                        connectNulls 
                      />
                    )}
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Impacted Metrics</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <table className="w-full">
                  <thead>
                    <tr className="border-b text-left text-muted-foreground">
                      <th className="pb-2">Metric</th>
                      <th className="pb-2">Before</th>
                      <th className="pb-2">After</th>
                      <th className="pb-2">Impact</th>
                    </tr>
                  </thead>
                  <tbody>
                    {impactedMetrics.map((metric, index) => (
                      <tr key={index} className="border-b">
                        <td className="py-2 font-medium">{metric.name}</td>
                        <td className="py-2">{metric.oldValue}</td>
                        <td className="py-2">{metric.newValue}</td>
                        <td className={`py-2 ${getImpactColor(metric.change)}`}>
                          {metric.change > 0 && '+'}
                          {metric.change}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Geographic Impact</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="flex items-center justify-center mb-4">
                  <Map className="h-6 w-6 mr-2 text-muted-foreground" />
                  <span className="text-muted-foreground">Affected areas around {locationFirstPart}</span>
                </div>
                
                <table className="w-full">
                  <thead>
                    <tr className="border-b text-left text-muted-foreground">
                      <th className="pb-2">Area</th>
                      <th className="pb-2">Distance</th>
                      <th className="pb-2">Impact Type</th>
                      <th className="pb-2">Severity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {affectedAreas.map((area, index) => (
                      <tr key={index} className="border-b">
                        <td className="py-2 font-medium">{area.name}</td>
                        <td className="py-2">{area.distance}</td>
                        <td className="py-2">{area.impact}</td>
                        <td className="py-2">
                          <Badge 
                            className={
                              area.change === "High" ? "bg-red-500" : 
                              area.change === "Medium" ? "bg-yellow-500" : "bg-green-500"
                            }
                          >
                            {area.change}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
          
          <div className="p-3 bg-muted rounded-md flex gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium">Validation Considerations</p>
              <p className="text-muted-foreground mt-1">
                This data change will affect {impactedMetrics.filter(m => m.change !== 0).length} related metrics
                and has a {overallImpact.toLowerCase()} impact on the overall safety score for {locationFirstPart}.
                Consider reviewing related data points before finalizing this change.
              </p>
            </div>
          </div>
        </div>
        
        <DialogFooter>
          <Button onClick={onClose}>Close</Button>
          <Button variant="outline" onClick={onClose}>Export Impact Report</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
