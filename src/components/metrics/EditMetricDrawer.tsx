
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Metric } from './MetricConfiguration';
import { 
  Save, 
  FileText, 
  Database, 
  BarChart, 
  Calculator, 
  LineChart, 
  History 
} from "lucide-react";

interface EditMetricDrawerProps {
  metric: Metric | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onMetricUpdated: (metric: Metric) => void;
}

export const EditMetricDrawer: React.FC<EditMetricDrawerProps> = ({
  metric,
  open,
  onOpenChange,
  onMetricUpdated
}) => {
  const [activeTab, setActiveTab] = useState("basic");
  const [name, setName] = useState(metric?.name || "");
  const [description, setDescription] = useState(metric?.description || "");
  const [category, setCategory] = useState(metric?.category || "");
  const [status, setStatus] = useState(metric?.status || "Draft");
  
  // Only update these values when the drawer opens with a metric
  React.useEffect(() => {
    if (metric) {
      setName(metric.name);
      setDescription(metric.description);
      setCategory(metric.category);
      setStatus(metric.status);
    }
  }, [metric]);
  
  const handleSave = () => {
    if (!metric) return;
    
    const updatedMetric: Metric = {
      ...metric,
      name,
      description,
      category,
      status: status as 'Active' | 'Draft' | 'Deprecated',
      lastUpdated: new Date().toISOString().split('T')[0]
    };
    
    onMetricUpdated(updatedMetric);
    toast.success("Metric updated successfully");
    onOpenChange(false);
  };

  if (!metric) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-[700px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Edit Metric</SheetTitle>
          <SheetDescription>
            <div className="flex items-center space-x-2">
              <span>{metric.id}</span>
              <span>•</span>
              <span>Version {metric.version}</span>
              <span>•</span>
              <Badge className={
                metric.status === 'Active' 
                  ? 'bg-green-500' 
                  : metric.status === 'Draft' 
                  ? 'bg-yellow-500' 
                  : 'bg-gray-500'
              }>
                {metric.status}
              </Badge>
            </div>
          </SheetDescription>
        </SheetHeader>
        
        <div className="py-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-6 mb-6">
              <TabsTrigger value="basic" className="flex flex-col items-center py-2">
                <FileText className="h-4 w-4 mb-1" />
                <span className="text-xs">Basic</span>
              </TabsTrigger>
              <TabsTrigger value="sources" className="flex flex-col items-center py-2">
                <Database className="h-4 w-4 mb-1" />
                <span className="text-xs">Sources</span>
              </TabsTrigger>
              <TabsTrigger value="algorithm" className="flex flex-col items-center py-2">
                <Calculator className="h-4 w-4 mb-1" />
                <span className="text-xs">Algorithm</span>
              </TabsTrigger>
              <TabsTrigger value="scoring" className="flex flex-col items-center py-2">
                <BarChart className="h-4 w-4 mb-1" />
                <span className="text-xs">Scoring</span>
              </TabsTrigger>
              <TabsTrigger value="visualization" className="flex flex-col items-center py-2">
                <LineChart className="h-4 w-4 mb-1" />
                <span className="text-xs">Visual</span>
              </TabsTrigger>
              <TabsTrigger value="history" className="flex flex-col items-center py-2">
                <History className="h-4 w-4 mb-1" />
                <span className="text-xs">History</span>
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="basic" className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Metric Name</label>
                  <Input 
                    placeholder="Metric name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category</label>
                  <Select 
                    value={category} 
                    onValueChange={setCategory}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Overall Safety">Overall Safety</SelectItem>
                      <SelectItem value="Harassment Level">Harassment Level</SelectItem>
                      <SelectItem value="Transportation Safety">Transportation Safety</SelectItem>
                      <SelectItem value="Health & Medical">Health & Medical</SelectItem>
                      <SelectItem value="Digital Safety">Digital Safety</SelectItem>
                      <SelectItem value="Cultural Safety">Cultural Safety</SelectItem>
                      <SelectItem value="Petty Crime">Petty Crime</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Textarea 
                    placeholder="Describe what this metric measures and how it's calculated..."
                    className="min-h-[120px]"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Status</label>
                  <Select 
                    value={status} 
                    onValueChange={setStatus}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Draft">Draft</SelectItem>
                      <SelectItem value="Deprecated">Deprecated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tags</label>
                  <Input 
                    placeholder="Enter comma-separated tags"
                    defaultValue="safety, index, overall"
                  />
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="sources" className="space-y-4">
              <div className="border rounded-md p-4">
                <h4 className="font-medium mb-3">Selected Data Sources</h4>
                
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 font-medium">Source</th>
                      <th className="text-left py-2 font-medium">Reliability</th>
                      <th className="text-left py-2 font-medium">Weight</th>
                      <th className="text-left py-2 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-2">Police Reports API</td>
                      <td className="py-2">
                        <Badge className="bg-green-500">High</Badge>
                      </td>
                      <td className="py-2">60%</td>
                      <td className="py-2">
                        <Badge variant="outline" className="text-green-600 border-green-300 bg-green-50">Active</Badge>
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Public Survey Data</td>
                      <td className="py-2">
                        <Badge className="bg-yellow-500">Medium</Badge>
                      </td>
                      <td className="py-2">30%</td>
                      <td className="py-2">
                        <Badge variant="outline" className="text-green-600 border-green-300 bg-green-50">Active</Badge>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2">Social Media Analysis</td>
                      <td className="py-2">
                        <Badge className="bg-red-500">Low</Badge>
                      </td>
                      <td className="py-2">10%</td>
                      <td className="py-2">
                        <Badge variant="outline" className="text-green-600 border-green-300 bg-green-50">Active</Badge>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <div className="border rounded-md p-4">
                <h4 className="font-medium mb-2">Data Quality Requirements</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Minimum Data Freshness:</span>
                    <span className="font-medium">7 days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Minimum Sources Required:</span>
                    <span className="font-medium">2</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Coverage Requirement:</span>
                    <span className="font-medium">75%</span>
                  </div>
                </div>
              </div>
              
              <div>
                <Button variant="outline" className="w-full">
                  <Database className="mr-2 h-4 w-4" />
                  Manage Data Sources
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="algorithm" className="space-y-4">
              <div className="border rounded-md p-4">
                <h4 className="font-medium mb-2">Algorithm Configuration</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Algorithm Type:</span>
                    <span className="font-medium">Simple Weighted Average</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Missing Data Handling:</span>
                    <span className="font-medium">Exclude from calculation</span>
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-muted/30 rounded-md">
                  <h5 className="font-medium text-sm mb-2">Formula:</h5>
                  <pre className="text-xs font-mono overflow-x-auto p-2 bg-white border rounded">
                    (source1Value * 0.6) + (source2Value * 0.3) + (source3Value * 0.1)
                  </pre>
                </div>
              </div>
              
              <div className="border rounded-md p-4">
                <h4 className="font-medium mb-2">Validation Rules</h4>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <div className="w-4 h-4 rounded-full bg-green-500 mr-2"></div>
                    <span className="text-sm">Enforce score range validation</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 rounded-full bg-gray-300 mr-2"></div>
                    <span className="text-sm">Detect and handle outliers</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 rounded-full bg-green-500 mr-2"></div>
                    <span className="text-sm">Enforce consistency with historical data</span>
                  </div>
                </div>
              </div>
              
              <div>
                <Button variant="outline" className="w-full">
                  <Calculator className="mr-2 h-4 w-4" />
                  Edit Algorithm
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="scoring" className="space-y-4">
              <div className="border rounded-md p-4">
                <h4 className="font-medium mb-2">Score Range</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Minimum Score:</span>
                    <span className="font-medium">0</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Maximum Score:</span>
                    <span className="font-medium">100</span>
                  </div>
                </div>
                
                <div className="mt-4">
                  <h5 className="text-sm font-medium mb-2">Safety Level Thresholds:</h5>
                  <div className="h-6 flex rounded-md overflow-hidden">
                    <div className="bg-red-500 h-full" style={{ width: '33%' }}></div>
                    <div className="bg-yellow-500 h-full" style={{ width: '33%' }}></div>
                    <div className="bg-green-500 h-full" style={{ width: '34%' }}></div>
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-xs">Low: 0-33</span>
                    <span className="text-xs">Medium: 34-66</span>
                    <span className="text-xs">High: 67-100</span>
                  </div>
                </div>
              </div>
              
              <div className="border rounded-md p-4">
                <h4 className="font-medium mb-2">Normalization Settings</h4>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <div className="w-4 h-4 rounded-full bg-gray-300 mr-2"></div>
                    <span className="text-sm">Apply Z-score normalization</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 rounded-full bg-green-500 mr-2"></div>
                    <span className="text-sm">Normalize against global average</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 rounded-full bg-gray-300 mr-2"></div>
                    <span className="text-sm">Apply regional adjustment</span>
                  </div>
                </div>
              </div>
              
              <div>
                <Button variant="outline" className="w-full">
                  <BarChart className="mr-2 h-4 w-4" />
                  Edit Scoring Scale
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="visualization" className="space-y-4">
              <div className="border rounded-md p-4">
                <h4 className="font-medium mb-2">Display Format</h4>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Selected Format:</span>
                  <span className="font-medium">Numerical</span>
                </div>
                
                <div className="mt-4">
                  <h5 className="text-sm font-medium mb-2">Preview:</h5>
                  <div className="flex justify-center p-4">
                    <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-2xl font-bold text-blue-600">85</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="border rounded-md p-4">
                <h4 className="font-medium mb-2">Chart Type</h4>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Selected Chart:</span>
                  <span className="font-medium">Bar Chart</span>
                </div>
              </div>
              
              <div className="border rounded-md p-4">
                <h4 className="font-medium mb-2">Color Scheme</h4>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Selected Scheme:</span>
                  <span className="font-medium">Traffic Light</span>
                </div>
                
                <div className="mt-2 flex space-x-1">
                  <div className="h-4 w-full bg-red-500 rounded"></div>
                  <div className="h-4 w-full bg-yellow-500 rounded"></div>
                  <div className="h-4 w-full bg-green-500 rounded"></div>
                </div>
              </div>
              
              <div>
                <Button variant="outline" className="w-full">
                  <LineChart className="mr-2 h-4 w-4" />
                  Edit Visualization
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="history" className="space-y-4">
              <div className="border rounded-md p-4">
                <h4 className="font-medium mb-3">Version History</h4>
                
                <div className="space-y-4">
                  <div className="flex">
                    <div className="mr-3">
                      <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-medium">2.3</div>
                      <div className="h-full w-0.5 bg-gray-200 mx-auto my-1"></div>
                    </div>
                    <div>
                      <div className="text-sm font-medium">Current version</div>
                      <div className="text-xs text-muted-foreground">Updated on 2025-05-01</div>
                      <div className="mt-1 text-sm">
                        Adjusted weighting for data sources, improved data validation rules
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <div className="mr-3">
                      <div className="w-6 h-6 rounded-full bg-gray-300 text-gray-700 flex items-center justify-center text-xs font-medium">2.2</div>
                      <div className="h-full w-0.5 bg-gray-200 mx-auto my-1"></div>
                    </div>
                    <div>
                      <div className="text-sm font-medium">Previous version</div>
                      <div className="text-xs text-muted-foreground">Updated on 2025-04-15</div>
                      <div className="mt-1 text-sm">
                        Added new data source, updated calculation formula
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <div className="mr-3">
                      <div className="w-6 h-6 rounded-full bg-gray-300 text-gray-700 flex items-center justify-center text-xs font-medium">2.1</div>
                      <div className="h-full w-0.5 bg-gray-200 mx-auto my-1"></div>
                    </div>
                    <div>
                      <div className="text-sm font-medium">Previous version</div>
                      <div className="text-xs text-muted-foreground">Updated on 2025-03-22</div>
                      <div className="mt-1 text-sm">
                        Improved normalization algorithm, adjusted thresholds
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <div className="mr-3">
                      <div className="w-6 h-6 rounded-full bg-gray-300 text-gray-700 flex items-center justify-center text-xs font-medium">2.0</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium">Major version</div>
                      <div className="text-xs text-muted-foreground">Released on 2025-02-10</div>
                      <div className="mt-1 text-sm">
                        Complete redesign of metric, now includes multiple data sources
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <Button variant="outline" className="w-full">
                  <History className="mr-2 h-4 w-4" />
                  Compare Versions
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <SheetFooter>
          <div className="flex justify-between w-full">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <div className="flex space-x-2">
              <Button variant="outline">
                Save as New Version
              </Button>
              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Update Metric
              </Button>
            </div>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
