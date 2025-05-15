
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { AlertCircle, AlertTriangle, AlertOctagon, CheckCircle, X, ThumbsUp, ThumbsDown, Edit, Search, Flag } from "lucide-react";
import { ValidationItem } from './ValidationWorkspace';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from "@/hooks/use-toast";

interface DataReviewPanelProps {
  item: ValidationItem;
  onClose: () => void;
  onStatusChange: (status: ValidationItem['status']) => void;
  onAssign: (assignee: string) => void;
  onShowSourceReliability?: () => void;
  onShowDataImpact?: () => void;
  onShowExpertReview?: () => void;
}

export const DataReviewPanel: React.FC<DataReviewPanelProps> = ({
  item,
  onClose,
  onStatusChange,
  onAssign,
  onShowSourceReliability,
  onShowDataImpact,
  onShowExpertReview
}) => {
  const [notes, setNotes] = useState('');
  const [reviewDecision, setReviewDecision] = useState<string>('');
  const [editedValue, setEditedValue] = useState<string>(item.newValue?.toString() || '');
  
  // Mock historical data
  const historicalData = [
    { date: '2025-05-07', value: 32 },
    { date: '2025-05-08', value: 34 },
    { date: '2025-05-09', value: 38 },
    { date: '2025-05-10', value: 40 },
    { date: '2025-05-11', value: 42 },
    { date: '2025-05-12', value: 45 },
    { date: '2025-05-13', value: 42 },
    { date: '2025-05-14', value: item.newValue || 0 }
  ];
  
  // Mock source reliability data
  const sourceReliability = {
    score: 87,
    accuracy: '94%',
    lastUpdated: '2 hours ago',
    dataQuality: 'High'
  };
  
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return <AlertOctagon className="h-5 w-5 text-red-500" />;
      case 'High':
        return <AlertCircle className="h-5 w-5 text-orange-500" />;
      case 'Medium':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'Low':
        return <AlertCircle className="h-5 w-5 text-blue-500" />;
      default:
        return null;
    }
  };
  
  const handleAccept = () => {
    onStatusChange('Validated');
    toast({
      title: "Value Accepted",
      description: "The new value has been validated."
    });
  };
  
  const handleReject = () => {
    onStatusChange('Rejected');
    toast({
      title: "Value Rejected",
      description: "The new value has been rejected."
    });
  };
  
  const handleEdit = () => {
    toast({
      title: "Value Edited",
      description: "The value has been manually updated."
    });
  };
  
  const handleRequestMoreData = () => {
    onStatusChange('Needs More Data');
    toast({
      title: "More Data Requested",
      description: "A request for additional data has been submitted."
    });
  };
  
  const handleSubmitDecision = () => {
    switch (reviewDecision) {
      case 'accept':
        handleAccept();
        break;
      case 'reject':
        handleReject();
        break;
      case 'moreData':
        handleRequestMoreData();
        break;
      default:
        toast({
          title: "Decision Required",
          description: "Please select a decision option.",
          variant: "destructive"
        });
    }
  };
  
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
          {getSeverityIcon(item.severity)}
          <h2 className="text-lg font-medium">Review: {item.id}</h2>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Validation Details</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Data Type:</span>
                    <span className="font-medium">{item.dataType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Location:</span>
                    <span className="font-medium">{item.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Source:</span>
                    <span className="font-medium">{item.source}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Detected:</span>
                    <span className="font-medium">{item.detectionTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Issue Type:</span>
                    <span className="font-medium">{item.issueType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status:</span>
                    <span className="font-medium">{item.status}</span>
                  </div>
                </div>
              </div>
              
              <Separator className="my-4" />
              
              <p className="mb-4">
                {item.description}
              </p>
              
              {(item.oldValue !== undefined && item.newValue !== undefined) && (
                <div className="grid grid-cols-2 gap-6 mt-4">
                  <div className="p-3 border rounded-md text-center">
                    <div className="text-muted-foreground text-xs mb-1">Previous Value</div>
                    <div className="text-2xl font-bold">{item.oldValue}</div>
                  </div>
                  <div className="p-3 border rounded-md text-center bg-muted/30">
                    <div className="text-muted-foreground text-xs mb-1">New Value</div>
                    <div className="text-2xl font-bold">{item.newValue}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {((item.newValue - item.oldValue) / item.oldValue * 100).toFixed(1)}% change
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          
          <Tabs defaultValue="comparison">
            <TabsList className="mb-4">
              <TabsTrigger value="comparison">Data Comparison</TabsTrigger>
              <TabsTrigger value="context">Context</TabsTrigger>
              <TabsTrigger value="history">Review History</TabsTrigger>
            </TabsList>
            
            <TabsContent value="comparison" className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Historical Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={historicalData}
                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                          dataKey="date" 
                          tick={{ fontSize: 12 }}
                          tickFormatter={(value) => value.split('-')[2]}
                        />
                        <YAxis />
                        <Tooltip />
                        <Area 
                          type="monotone" 
                          dataKey="value" 
                          stroke="#8884d8" 
                          fill="#8884d8" 
                          fillOpacity={0.3}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={onShowSourceReliability}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex justify-between">
                    <span>Source Information</span>
                    <Button variant="ghost" size="sm" className="h-6 p-0">
                      <span className="text-xs text-blue-500">View Details</span>
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    <div className="text-center p-2 bg-muted/30 rounded-md">
                      <div className="text-sm font-medium">{sourceReliability.score}/100</div>
                      <div className="text-xs text-muted-foreground">Reliability Score</div>
                    </div>
                    <div className="text-center p-2 bg-muted/30 rounded-md">
                      <div className="text-sm font-medium">{sourceReliability.accuracy}</div>
                      <div className="text-xs text-muted-foreground">Accuracy</div>
                    </div>
                    <div className="text-center p-2 bg-muted/30 rounded-md">
                      <div className="text-sm font-medium">{sourceReliability.lastUpdated}</div>
                      <div className="text-xs text-muted-foreground">Last Updated</div>
                    </div>
                    <div className="text-center p-2 bg-muted/30 rounded-md">
                      <div className="text-sm font-medium">{sourceReliability.dataQuality}</div>
                      <div className="text-xs text-muted-foreground">Data Quality</div>
                    </div>
                  </div>
                  
                  <div className="text-xs text-muted-foreground">
                    <p>
                      This data comes from a reliable source with a strong historical track record. 
                      The source has provided accurate data for the past 6 months with minimal corrections needed.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="context" className="space-y-4">
              <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={onShowDataImpact}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex justify-between">
                    <span>Related Data Points</span>
                    <Button variant="ghost" size="sm" className="h-6 p-0">
                      <span className="text-xs text-blue-500">View Impact Analysis</span>
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="p-2 border rounded-md flex justify-between items-center">
                      <div>
                        <div className="text-sm font-medium">Response Time</div>
                        <div className="text-xs text-muted-foreground">Same location</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">5.2 minutes</div>
                        <div className="text-xs text-green-600">-15% change</div>
                      </div>
                    </div>
                    <div className="p-2 border rounded-md flex justify-between items-center">
                      <div>
                        <div className="text-sm font-medium">Officer Coverage</div>
                        <div className="text-xs text-muted-foreground">Same location</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">24 officers</div>
                        <div className="text-xs text-red-600">+8% change</div>
                      </div>
                    </div>
                    <div className="p-2 border rounded-md flex justify-between items-center">
                      <div>
                        <div className="text-sm font-medium">{item.dataType}</div>
                        <div className="text-xs text-muted-foreground">Adjacent neighborhood</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{item.oldValue ? (item.oldValue * 0.92).toFixed(1) : 'N/A'}</div>
                        <div className="text-xs text-orange-600">+4% change</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Seasonal Patterns</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    Historical data shows typical fluctuations during this time of year:
                  </p>
                  <div className="h-32">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={[
                          { month: 'Jan', thisYear: 25, lastYear: 22 },
                          { month: 'Feb', thisYear: 27, lastYear: 24 },
                          { month: 'Mar', thisYear: 30, lastYear: 28 },
                          { month: 'Apr', thisYear: 35, lastYear: 32 },
                          { month: 'May', thisYear: item.newValue || 0, lastYear: 38 },
                          { month: 'Jun', thisYear: null, lastYear: 42 },
                          { month: 'Jul', thisYear: null, lastYear: 45 }
                        ]}
                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Area 
                          type="monotone" 
                          dataKey="thisYear" 
                          name="This Year"
                          stroke="#8884d8" 
                          fill="#8884d8" 
                          fillOpacity={0.3}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="lastYear"
                          name="Last Year"
                          stroke="#82ca9d" 
                          fill="#82ca9d" 
                          fillOpacity={0.3}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="history" className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Review Timeline</CardTitle>
                </CardHeader>
                <CardContent className="relative pl-6 pb-6">
                  <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-muted" />
                  
                  <div className="mb-4 relative">
                    <div className="absolute -left-6 top-0.5 w-3 h-3 rounded-full bg-blue-500" />
                    <div className="text-sm font-medium">{item.detectionTime}</div>
                    <div className="text-xs text-muted-foreground">Item detected and flagged for review</div>
                  </div>
                  
                  {item.status === 'In Review' && (
                    <div className="mb-4 relative">
                      <div className="absolute -left-6 top-0.5 w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="text-sm font-medium">2025-05-14 09:45</div>
                      <div className="text-xs text-muted-foreground">Review started by {item.assignedTo}</div>
                    </div>
                  )}
                  
                  {(item.status === 'Validated' || item.status === 'Rejected') && (
                    <>
                      <div className="mb-4 relative">
                        <div className="absolute -left-6 top-0.5 w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="text-sm font-medium">2025-05-14 09:45</div>
                        <div className="text-xs text-muted-foreground">Review started by {item.assignedTo}</div>
                      </div>
                      <div className="relative">
                        <div className="absolute -left-6 top-0.5 w-3 h-3 rounded-full bg-green-500" />
                        <div className="text-sm font-medium">2025-05-14 10:15</div>
                        <div className="text-xs text-muted-foreground">
                          Item {item.status === 'Validated' ? 'validated' : 'rejected'} by {item.assignedTo}
                        </div>
                        <div className="p-2 border rounded-md mt-2 text-xs">
                          The value was {item.status === 'Validated' ? 'accepted' : 'rejected'} based on
                          historical patterns and source reliability.
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      
      <div className="border-t p-4">
        <h3 className="font-medium mb-2">Review Decision</h3>
        
        <div className="mb-4">
          <RadioGroup 
            value={reviewDecision} 
            onValueChange={setReviewDecision}
            className="flex flex-wrap gap-2"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="accept" id="accept" />
              <Label htmlFor="accept">Accept New Value</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="reject" id="reject" />
              <Label htmlFor="reject">Reject New Value</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="edit" id="edit" />
              <Label htmlFor="edit">Edit Value</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="moreData" id="moreData" />
              <Label htmlFor="moreData">Need More Data</Label>
            </div>
          </RadioGroup>
        </div>
        
        {reviewDecision === 'edit' && (
          <div className="mb-4">
            <Label htmlFor="editedValue">Corrected Value</Label>
            <Input
              id="editedValue"
              type="number"
              value={editedValue}
              onChange={(e) => setEditedValue(e.target.value)}
              className="mt-1"
            />
          </div>
        )}
        
        <div className="mb-4">
          <Label htmlFor="notes">Review Notes</Label>
          <Textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add your justification for this decision..."
            className="h-20 mt-1"
          />
        </div>
        
        <div className="flex justify-between">
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onAssign(localStorage.getItem('userName') || 'Current User')}
            >
              Claim Item
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onStatusChange('Needs More Data')}
            >
              <Search className="h-4 w-4 mr-2" />
              Request Data
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={onShowExpertReview}
            >
              <Flag className="h-4 w-4 mr-2" />
              Expert Review
            </Button>
          </div>
          
          <Button onClick={handleSubmitDecision}>Submit Decision</Button>
        </div>
      </div>
    </div>
  );
};
