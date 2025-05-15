
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Metric } from './MetricConfiguration';
import { 
  FileText, 
  Database, 
  Calculator, 
  BarChart, 
  LineChart, 
  History,
  X,
  Edit
} from "lucide-react";

interface MetricDetailViewProps {
  metric: Metric | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEditMetric: (metric: Metric) => void;
}

export const MetricDetailView: React.FC<MetricDetailViewProps> = ({
  metric,
  open,
  onOpenChange,
  onEditMetric,
}) => {
  const [activeTab, setActiveTab] = useState("overview");
  
  if (!metric) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] p-0">
        <DialogHeader className="p-6 pb-2">
          <div className="flex justify-between items-start">
            <div>
              <DialogTitle className="text-2xl">{metric.name}</DialogTitle>
              <div className="flex items-center gap-2 mt-2">
                <Badge className={
                  metric.status === 'Active' 
                    ? 'bg-green-500' 
                    : metric.status === 'Draft' 
                    ? 'bg-yellow-500' 
                    : 'bg-gray-500'
                }>
                  {metric.status}
                </Badge>
                <Badge variant="outline" className="bg-muted/50">
                  {metric.id}
                </Badge>
                <Badge variant="outline" className="bg-blue-50">
                  v{metric.version}
                </Badge>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>
        
        <Tabs 
          value={activeTab} 
          onValueChange={setActiveTab}
          className="w-full"
        >
          <div className="border-b">
            <ScrollArea className="w-full" orientation="horizontal">
              <TabsList className="px-6">
                <TabsTrigger value="overview" className="flex items-center">
                  <FileText className="h-4 w-4 mr-2" />
                  Overview
                </TabsTrigger>
                <TabsTrigger value="data-sources" className="flex items-center">
                  <Database className="h-4 w-4 mr-2" />
                  Data Sources
                </TabsTrigger>
                <TabsTrigger value="algorithm" className="flex items-center">
                  <Calculator className="h-4 w-4 mr-2" />
                  Algorithm
                </TabsTrigger>
                <TabsTrigger value="scale" className="flex items-center">
                  <BarChart className="h-4 w-4 mr-2" />
                  Scale & Thresholds
                </TabsTrigger>
                <TabsTrigger value="usage" className="flex items-center">
                  <LineChart className="h-4 w-4 mr-2" />
                  Usage Analysis
                </TabsTrigger>
                <TabsTrigger value="history" className="flex items-center">
                  <History className="h-4 w-4 mr-2" />
                  Version History
                </TabsTrigger>
              </TabsList>
            </ScrollArea>
          </div>
          
          <TabsContent value="overview" className="p-6 pt-4">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">Description</h3>
                  <p>{metric.description}</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">Category</h3>
                  <p>{metric.category}</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">Last Updated</h3>
                  <p>{metric.lastUpdated}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">Data Quality</h3>
                  <div className="flex items-center">
                    <span className="font-medium mr-2">{metric.confidenceScore}</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded overflow-hidden">
                      <div 
                        className={`h-full ${
                          metric.confidenceScore >= 90 ? "bg-green-500" :
                          metric.confidenceScore >= 70 ? "bg-yellow-500" :
                          "bg-red-500"
                        }`}
                        style={{ width: `${metric.confidenceScore}%` }}
                      />
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">Usage</h3>
                  <p>Used in {metric.usedInCities} cities</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">Data Sources</h3>
                  <p>{metric.dataSourceCount} connected sources</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Sample Visualization</h3>
              <div className="border rounded-md p-4 bg-muted/20">
                <div className="flex justify-center">
                  <div>
                    <div className="w-32 h-32 rounded-full bg-blue-100 border-8 border-blue-500 flex items-center justify-center mb-4 mx-auto">
                      <span className="text-3xl font-bold text-blue-800">85</span>
                    </div>
                    <div className="text-center">
                      <div className="font-medium text-lg">{metric.name}</div>
                      <div className="text-sm text-muted-foreground">High Safety Rating</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="data-sources" className="p-6 pt-4">
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-3">Connected Data Sources</h3>
                <div className="border rounded-md overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-muted/50">
                        <th className="px-4 py-2 text-left text-sm font-medium">Source Name</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Reliability</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Weight</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Coverage</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Freshness</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="px-4 py-2">Police Reports API</td>
                        <td className="px-4 py-2">
                          <Badge className="bg-green-500">High</Badge>
                        </td>
                        <td className="px-4 py-2">60%</td>
                        <td className="px-4 py-2">95%</td>
                        <td className="px-4 py-2">Daily</td>
                      </tr>
                      <tr className="border-t bg-muted/20">
                        <td className="px-4 py-2">Public Survey Data</td>
                        <td className="px-4 py-2">
                          <Badge className="bg-yellow-500">Medium</Badge>
                        </td>
                        <td className="px-4 py-2">30%</td>
                        <td className="px-4 py-2">78%</td>
                        <td className="px-4 py-2">Weekly</td>
                      </tr>
                      <tr className="border-t">
                        <td className="px-4 py-2">Social Media Analysis</td>
                        <td className="px-4 py-2">
                          <Badge className="bg-red-500">Low</Badge>
                        </td>
                        <td className="px-4 py-2">10%</td>
                        <td className="px-4 py-2">60%</td>
                        <td className="px-4 py-2">Real-time</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium mb-3">Weight Distribution</h3>
                  <div className="h-40 border rounded-md p-4 bg-muted/20 flex items-center justify-center">
                    <div className="w-40 h-40 rounded-full bg-gray-100 flex items-center justify-center relative">
                      <div className="absolute inset-0" style={{ 
                        clipPath: 'polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, 50% 100%)',
                        backgroundColor: '#10b981'
                      }}></div>
                      <div className="absolute inset-0" style={{ 
                        clipPath: 'polygon(50% 50%, 50% 0%, 0% 0%, 0% 50%)',
                        backgroundColor: '#f59e0b'
                      }}></div>
                      <div className="absolute inset-0" style={{ 
                        clipPath: 'polygon(50% 50%, 0% 50%, 0% 100%, 50% 100%)',
                        backgroundColor: '#ef4444'
                      }}></div>
                      <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center z-10">
                        <div className="text-sm font-medium">
                          Weight
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3">Data Quality Metrics</h3>
                  <div className="border rounded-md p-4 space-y-3">
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Coverage</span>
                        <span className="font-medium">87%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="bg-green-500 h-full" style={{ width: '87%' }}></div>
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Reliability</span>
                        <span className="font-medium">78%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="bg-yellow-500 h-full" style={{ width: '78%' }}></div>
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Freshness</span>
                        <span className="font-medium">92%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="bg-green-500 h-full" style={{ width: '92%' }}></div>
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Consistency</span>
                        <span className="font-medium">81%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="bg-green-500 h-full" style={{ width: '81%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="algorithm" className="p-6 pt-4">
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-3">Algorithm Configuration</h3>
                <div className="border rounded-md p-4 grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">Algorithm Type</div>
                    <div className="font-medium">Simple Weighted Average</div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">Missing Data Handling</div>
                    <div className="font-medium">Exclude from calculation</div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">Output Range</div>
                    <div className="font-medium">0 - 100</div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">Validation Rules</div>
                    <div className="font-medium">3 active rules</div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium mb-3">Formula Visualization</h3>
                <div className="border rounded-md p-4 bg-muted/10">
                  <div className="p-3 bg-white rounded border">
                    <pre className="text-sm font-mono overflow-x-auto">
                      score = (source1Value * 0.6) + (source2Value * 0.3) + (source3Value * 0.1)
                    </pre>
                  </div>
                  
                  <div className="mt-4 p-3 bg-white rounded border">
                    <div className="text-sm font-medium mb-2">Sample Calculation</div>
                    <div className="space-y-1 font-mono text-xs">
                      <div>Police Reports API: <span className="font-medium">78</span> × <span className="text-primary">0.6</span> = <span className="font-medium">46.8</span></div>
                      <div>Public Survey Data: <span className="font-medium">65</span> × <span className="text-primary">0.3</span> = <span className="font-medium">19.5</span></div>
                      <div>Social Media Analysis: <span className="font-medium">52</span> × <span className="text-primary">0.1</span> = <span className="font-medium">5.2</span></div>
                      <div className="mt-1 pt-1 border-t">
                        Final Score: <span className="font-medium">71.5</span> ⟶ <Badge className="bg-green-500">High Safety</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium mb-3">Performance Metrics</h3>
                <div className="border rounded-md p-4 grid grid-cols-3 gap-4">
                  <div className="p-3 bg-muted/20 rounded-md text-center">
                    <div className="text-2xl font-bold text-green-600">98%</div>
                    <div className="text-sm text-muted-foreground">Calculation Success Rate</div>
                  </div>
                  
                  <div className="p-3 bg-muted/20 rounded-md text-center">
                    <div className="text-2xl font-bold text-blue-600">45ms</div>
                    <div className="text-sm text-muted-foreground">Average Computation Time</div>
                  </div>
                  
                  <div className="p-3 bg-muted/20 rounded-md text-center">
                    <div className="text-2xl font-bold text-yellow-600">0.6%</div>
                    <div className="text-sm text-muted-foreground">Error Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="scale" className="p-6 pt-4">
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-3">Score Distribution</h3>
                <div className="border rounded-md p-4 bg-muted/10 h-60 flex items-center justify-center">
                  <div className="w-full h-40">
                    <div className="relative h-full">
                      <div className="absolute bottom-0 left-0 w-8 bg-blue-500 rounded-t-md" style={{ height: '30%' }}></div>
                      <div className="absolute bottom-0 left-12 w-8 bg-blue-500 rounded-t-md" style={{ height: '45%' }}></div>
                      <div className="absolute bottom-0 left-24 w-8 bg-blue-500 rounded-t-md" style={{ height: '60%' }}></div>
                      <div className="absolute bottom-0 left-36 w-8 bg-blue-500 rounded-t-md" style={{ height: '85%' }}></div>
                      <div className="absolute bottom-0 left-48 w-8 bg-blue-500 rounded-t-md" style={{ height: '70%' }}></div>
                      <div className="absolute bottom-0 left-60 w-8 bg-blue-500 rounded-t-md" style={{ height: '55%' }}></div>
                      <div className="absolute bottom-0 left-72 w-8 bg-blue-500 rounded-t-md" style={{ height: '40%' }}></div>
                      <div className="absolute bottom-0 left-84 w-8 bg-blue-500 rounded-t-md" style={{ height: '25%' }}></div>
                      <div className="absolute bottom-0 left-96 w-8 bg-blue-500 rounded-t-md" style={{ height: '15%' }}></div>
                    </div>
                    <div className="h-0.5 w-full bg-gray-300 mt-2"></div>
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <div>0</div>
                      <div>10</div>
                      <div>20</div>
                      <div>30</div>
                      <div>40</div>
                      <div>50</div>
                      <div>60</div>
                      <div>70</div>
                      <div>80</div>
                      <div>90</div>
                      <div>100</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium mb-3">Safety Level Thresholds</h3>
                <div className="border rounded-md p-4">
                  <div className="py-4">
                    <div className="h-8 flex rounded-md overflow-hidden">
                      <div className="bg-red-500 h-full relative" style={{ width: '33%' }}>
                        <span className="absolute inset-0 flex items-center justify-center text-white text-sm font-medium">Low Safety</span>
                      </div>
                      <div className="bg-yellow-500 h-full relative" style={{ width: '33%' }}>
                        <span className="absolute inset-0 flex items-center justify-center text-white text-sm font-medium">Medium Safety</span>
                      </div>
                      <div className="bg-green-500 h-full relative" style={{ width: '34%' }}>
                        <span className="absolute inset-0 flex items-center justify-center text-white text-sm font-medium">High Safety</span>
                      </div>
                    </div>
                    <div className="flex justify-between mt-2 text-sm">
                      <span>0</span>
                      <span>33</span>
                      <span>67</span>
                      <span>100</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium mb-3">Comparative Benchmarks</h3>
                  <div className="border rounded-md p-4 space-y-3">
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Global Average</span>
                        <span className="font-medium">72</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-full" style={{ width: '72%' }}></div>
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Regional Average</span>
                        <span className="font-medium">68</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-full" style={{ width: '68%' }}></div>
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Top Performers</span>
                        <span className="font-medium">89</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="bg-green-500 h-full" style={{ width: '89%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3">Regional Adjustments</h3>
                  <div className="border rounded-md p-4 bg-muted/10 h-40 flex flex-col justify-center">
                    <div className="text-sm text-muted-foreground text-center mb-3">No regional adjustments configured</div>
                    <Button variant="outline" className="w-full">Configure Adjustments</Button>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="usage" className="p-6 pt-4">
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-3">Cities Using This Metric</h3>
                <div className="border rounded-md">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-muted/50">
                        <th className="px-4 py-2 text-left text-sm font-medium">City</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Region</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Current Score</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Trend</th>
                        <th className="px-4 py-2 text-left text-sm font-medium">Last Updated</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="px-4 py-2">New York</td>
                        <td className="px-4 py-2">North America</td>
                        <td className="px-4 py-2">
                          <Badge className="bg-green-500">78</Badge>
                        </td>
                        <td className="px-4 py-2">
                          <div className="flex items-center text-green-600">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 mr-1">
                              <path fillRule="evenodd" d="M12 7a1 1 0 01-1-1V5.414l-4.293 4.293a1 1 0 01-1.414-1.414l4.293-4.293H8a1 1 0 010-2h5a1 1 0 011 1v5a1 1 0 01-1 1z" clipRule="evenodd" />
                            </svg>
                            +4%
                          </div>
                        </td>
                        <td className="px-4 py-2">2025-05-12</td>
                      </tr>
                      <tr className="border-t bg-muted/20">
                        <td className="px-4 py-2">London</td>
                        <td className="px-4 py-2">Europe</td>
                        <td className="px-4 py-2">
                          <Badge className="bg-green-500">85</Badge>
                        </td>
                        <td className="px-4 py-2">
                          <div className="flex items-center text-green-600">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 mr-1">
                              <path fillRule="evenodd" d="M12 7a1 1 0 01-1-1V5.414l-4.293 4.293a1 1 0 01-1.414-1.414l4.293-4.293H8a1 1 0 010-2h5a1 1 0 011 1v5a1 1 0 01-1 1z" clipRule="evenodd" />
                            </svg>
                            +2%
                          </div>
                        </td>
                        <td className="px-4 py-2">2025-05-10</td>
                      </tr>
                      <tr className="border-t">
                        <td className="px-4 py-2">Tokyo</td>
                        <td className="px-4 py-2">Asia</td>
                        <td className="px-4 py-2">
                          <Badge className="bg-green-500">91</Badge>
                        </td>
                        <td className="px-4 py-2">
                          <div className="flex items-center text-gray-600">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 mr-1">
                              <path fillRule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
                            </svg>
                            0%
                          </div>
                        </td>
                        <td className="px-4 py-2">2025-05-08</td>
                      </tr>
                      <tr className="border-t bg-muted/20">
                        <td className="px-4 py-2">São Paulo</td>
                        <td className="px-4 py-2">South America</td>
                        <td className="px-4 py-2">
                          <Badge className="bg-yellow-500">63</Badge>
                        </td>
                        <td className="px-4 py-2">
                          <div className="flex items-center text-red-600">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 mr-1">
                              <path fillRule="evenodd" d="M12 13a1 1 0 01-1 1H9.414l4.293 4.293a1 1 0 01-1.414 1.414l-4.293-4.293V17a1 1 0 01-2 0v-5a1 1 0 011-1h5a1 1 0 011 1z" clipRule="evenodd" />
                            </svg>
                            -3%
                          </div>
                        </td>
                        <td className="px-4 py-2">2025-05-05</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium mb-3">Integration Points</h3>
                  <div className="border rounded-md p-4 bg-muted/10 space-y-2">
                    <div className="flex justify-between p-2 bg-white rounded border">
                      <span className="text-sm">City Safety Dashboard</span>
                      <Badge variant="outline" className="bg-green-50 text-green-600">Active</Badge>
                    </div>
                    <div className="flex justify-between p-2 bg-white rounded border">
                      <span className="text-sm">Public Safety Report</span>
                      <Badge variant="outline" className="bg-green-50 text-green-600">Active</Badge>
                    </div>
                    <div className="flex justify-between p-2 bg-white rounded border">
                      <span className="text-sm">Mobile Safety App</span>
                      <Badge variant="outline" className="bg-green-50 text-green-600">Active</Badge>
                    </div>
                    <div className="flex justify-between p-2 bg-white rounded border">
                      <span className="text-sm">City Comparison Tool</span>
                      <Badge variant="outline" className="bg-green-50 text-green-600">Active</Badge>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3">Dependency Diagram</h3>
                  <div className="border rounded-md p-4 bg-muted/10 h-40 flex items-center justify-center">
                    <div className="text-center">
                      <div className="bg-blue-100 p-2 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-2 border border-blue-300">
                        <div className="text-xs font-medium">This<br/>Metric</div>
                      </div>
                      <div className="flex justify-center space-x-4">
                        <div className="bg-gray-100 p-1 rounded w-16 h-12 flex items-center justify-center text-xs border border-gray-300">
                          Sub-metric A
                        </div>
                        <div className="bg-gray-100 p-1 rounded w-16 h-12 flex items-center justify-center text-xs border border-gray-300">
                          Sub-metric B
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium mb-3">Usage Statistics</h3>
                <div className="grid grid-cols-4 gap-4">
                  <div className="p-3 bg-muted/20 rounded-md text-center border">
                    <div className="text-2xl font-bold text-blue-600">24</div>
                    <div className="text-sm text-muted-foreground">Cities</div>
                  </div>
                  
                  <div className="p-3 bg-muted/20 rounded-md text-center border">
                    <div className="text-2xl font-bold text-blue-600">1,248</div>
                    <div className="text-sm text-muted-foreground">Calculations</div>
                  </div>
                  
                  <div className="p-3 bg-muted/20 rounded-md text-center border">
                    <div className="text-2xl font-bold text-blue-600">183</div>
                    <div className="text-sm text-muted-foreground">Data Points</div>
                  </div>
                  
                  <div className="p-3 bg-muted/20 rounded-md text-center border">
                    <div className="text-2xl font-bold text-blue-600">74.5</div>
                    <div className="text-sm text-muted-foreground">Avg. Score</div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="history" className="p-6 pt-4">
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-3">Version History</h3>
                <div className="border rounded-md p-4">
                  <div className="space-y-6">
                    <div className="flex">
                      <div className="mr-3">
                        <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-medium">2.3</div>
                        <div className="h-full w-0.5 bg-gray-200 mx-auto my-1"></div>
                      </div>
                      <div>
                        <div className="text-sm font-medium">Current version</div>
                        <div className="text-xs text-muted-foreground">Updated on 2025-05-01</div>
                        <div className="mt-1 text-sm">
                          <p>Adjusted weighting for data sources, improved data validation rules</p>
                          <div className="mt-2 text-sm">
                            <span className="text-muted-foreground">Updated by:</span> Alex Johnson
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex">
                      <div className="mr-3">
                        <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-700 flex items-center justify-center text-sm font-medium">2.2</div>
                        <div className="h-full w-0.5 bg-gray-200 mx-auto my-1"></div>
                      </div>
                      <div>
                        <div className="text-sm font-medium">Previous version</div>
                        <div className="text-xs text-muted-foreground">Updated on 2025-04-15</div>
                        <div className="mt-1 text-sm">
                          <p>Added new data source, updated calculation formula</p>
                          <div className="mt-2">
                            <Badge variant="outline" className="mr-1">Added Social Media Analysis source</Badge>
                            <Badge variant="outline">Formula adjustment</Badge>
                          </div>
                          <div className="mt-2 text-sm">
                            <span className="text-muted-foreground">Updated by:</span> Maya Williams
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex">
                      <div className="mr-3">
                        <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-700 flex items-center justify-center text-sm font-medium">2.1</div>
                        <div className="h-full w-0.5 bg-gray-200 mx-auto my-1"></div>
                      </div>
                      <div>
                        <div className="text-sm font-medium">Previous version</div>
                        <div className="text-xs text-muted-foreground">Updated on 2025-03-22</div>
                        <div className="mt-1 text-sm">
                          <p>Improved normalization algorithm, adjusted thresholds</p>
                          <div className="mt-2">
                            <Badge variant="outline">Threshold adjustment</Badge>
                          </div>
                          <div className="mt-2 text-sm">
                            <span className="text-muted-foreground">Updated by:</span> Sarah Chen
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex">
                      <div className="mr-3">
                        <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-700 flex items-center justify-center text-sm font-medium">2.0</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium">Major version</div>
                        <div className="text-xs text-muted-foreground">Released on 2025-02-10</div>
                        <div className="mt-1 text-sm">
                          <p>Complete redesign of metric, now includes multiple data sources</p>
                          <div className="mt-2">
                            <Badge variant="outline" className="mr-1">Major update</Badge>
                            <Badge variant="outline" className="mr-1">Algorithm change</Badge>
                            <Badge variant="outline">New data sources</Badge>
                          </div>
                          <div className="mt-2 text-sm">
                            <span className="text-muted-foreground">Updated by:</span> David Park
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter className="p-6 pt-2">
          <Button onClick={() => onEditMetric(metric)}>
            <Edit className="h-4 w-4 mr-2" />
            Edit Metric
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
