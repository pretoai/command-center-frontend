
import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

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
  // Calculate change percentage
  const changePercentage = oldValue && newValue 
    ? ((newValue - oldValue) / oldValue * 100).toFixed(1)
    : "N/A";
    
  // Determine impact level based on change percentage
  const getImpactLevel = () => {
    const change = parseFloat(changePercentage as string);
    if (isNaN(change)) return "Unknown";
    if (Math.abs(change) > 20) return "High";
    if (Math.abs(change) > 10) return "Medium";
    return "Low";
  };
  
  const impactLevel = getImpactLevel();
  
  // Mock data for safety score impact
  const safetyScoreData = [
    { name: 'Jan', score: 64 },
    { name: 'Feb', score: 68 },
    { name: 'Mar', score: 65 },
    { name: 'Apr', score: 67 },
    { name: 'May', score: newValue ? (oldValue || 0) * 0.8 + newValue * 0.2 : 70 }, // Weighted impact
    { name: 'Jun (Proj.)', score: newValue ? (oldValue || 0) * 0.5 + newValue * 0.5 : 72 }, // Projected
    { name: 'Jul (Proj.)', score: newValue || 74 } // Fully incorporated
  ];
  
  // Mock data for affected neighborhoods
  const affectedAreaData = [
    { name: 'Downtown', impact: 85 },
    { name: 'Midtown', impact: 67 },
    { name: 'Westside', impact: 52 },
    { name: 'Eastside', impact: 41 },
    { name: 'Southside', impact: 33 }
  ];
  
  // Mock data for related metrics
  const relatedMetricsData = [
    { name: 'Response Time', change: -12 },
    { name: 'Incident Rate', change: 8 },
    { name: 'Lighting Coverage', change: -5 },
    { name: 'Public Perception', change: 15 }
  ];
  
  // Generate color based on change value
  const getChangeColor = (change: number) => {
    return change > 0 ? '#ef4444' : '#22c55e'; // Red for increases, green for decreases
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Data Impact Analysis</DialogTitle>
          <DialogDescription>
            Analyzing the impact of {dataType} changes in {location}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-muted-foreground text-sm">Value Change</div>
                <div className="flex items-center justify-center gap-2 mt-1">
                  <span className="text-xl font-medium line-through">{oldValue}</span>
                  <span className="text-3xl font-bold">{newValue}</span>
                </div>
                <Badge 
                  className={`mt-2 ${
                    parseFloat(changePercentage as string) > 0 ? 'bg-red-500' : 'bg-green-500'
                  }`}
                >
                  {changePercentage}%
                </Badge>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-muted-foreground text-sm">Impact Level</div>
                <div className="text-3xl font-bold mt-1">{impactLevel}</div>
                <Badge 
                  className={`mt-2 ${
                    impactLevel === 'High' ? 'bg-red-500' : 
                    impactLevel === 'Medium' ? 'bg-yellow-500' : 
                    'bg-green-500'
                  }`}
                >
                  {impactLevel === 'High' ? 'Significant' : 
                   impactLevel === 'Medium' ? 'Moderate' : 
                   'Minimal'}
                </Badge>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-muted-foreground text-sm">Affected Areas</div>
                <div className="text-3xl font-bold mt-1">{affectedAreaData.length}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {affectedAreaData.length > 3 ? 'Widespread Impact' : 'Localized Impact'}
                </div>
              </CardContent>
            </Card>
          </div>
          
          {impactLevel === 'High' && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-md flex gap-2">
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-red-800">High Impact Warning</h4>
                <p className="text-sm text-red-700 mt-1">
                  This change represents a significant shift in the data that may substantially
                  affect overall safety scores and public-facing metrics. Consider additional
                  verification before proceeding.
                </p>
              </div>
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Safety Score Trend</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={safetyScoreData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis domain={[50, 100]} />
                      <Tooltip />
                      <Line 
                        type="monotone" 
                        dataKey="score" 
                        stroke="#8884d8" 
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="text-xs text-muted-foreground mt-4">
                  Gray sections represent projected values after incorporating the new data.
                  Final impact may vary based on weighting factors and seasonal adjustments.
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Affected Areas</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart 
                      data={affectedAreaData}
                      layout="vertical"
                      margin={{ left: 20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" domain={[0, 100]} />
                      <YAxis dataKey="name" type="category" width={80} />
                      <Tooltip />
                      <Bar dataKey="impact" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Related Metrics Impact</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={relatedMetricsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis domain={[-20, 20]} />
                    <Tooltip />
                    <Bar 
                      dataKey="change" 
                      fill="#8884d8" 
                      label={{ position: 'top' }}
                    >
                      {relatedMetricsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={getChangeColor(entry.change)} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-4 p-3 bg-muted rounded-md text-sm">
                <h4 className="font-medium mb-2">Impact Summary</h4>
                <p>
                  This change will most significantly affect Response Time metrics, with a projected
                  12% improvement. However, Incident Rate may increase by approximately 8%, which
                  should be monitored closely in the coming weeks.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={onClose}>Acknowledge Impact</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
