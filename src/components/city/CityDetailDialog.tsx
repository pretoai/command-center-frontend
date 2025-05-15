
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Map, 
  Database, 
  LineChart, 
  Calendar, 
  BarChart3, 
  Edit, 
  Pause, 
  Play, 
  FileOutput
} from "lucide-react";
import { City } from "@/types/city";
import { toast } from "sonner";

interface CityDetailDialogProps {
  city: City;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CityDetailDialog = ({ city, open, onOpenChange }: CityDetailDialogProps) => {
  const statusColors = {
    active: 'bg-green-500',
    inSetup: 'bg-yellow-500',
    paused: 'bg-gray-500'
  };
  
  const priorityColors = {
    high: 'bg-red-100 text-red-800',
    medium: 'bg-amber-100 text-amber-800',
    low: 'bg-blue-100 text-blue-800'
  };

  const handleToggleStatus = () => {
    // In a real app, this would call an API to update the city status
    toast.success(`${city.name} status ${city.status === 'active' ? 'paused' : 'activated'}`, {
      description: `The city has been ${city.status === 'active' ? 'paused' : 'activated'} successfully.`
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-2xl">{city.name}</DialogTitle>
              <DialogDescription>
                {city.country}, {city.region}
              </DialogDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full ${statusColors[city.status as keyof typeof statusColors]}`} />
              <span className="text-sm capitalize">{city.status.replace('inSetup', 'In Setup')}</span>
              <Badge variant="outline" className={`ml-2 ${priorityColors[city.priority as keyof typeof priorityColors]}`}>
                {city.priority} Priority
              </Badge>
            </div>
          </div>
        </DialogHeader>
        
        <div className="flex items-center justify-end gap-2 mt-2">
          <Button variant="outline" size="sm" onClick={() => toast.success("Collection triggered", { description: `Data collection for ${city.name} has been initiated.` })}>
            Collect Data Now
          </Button>
          <Button variant="outline" size="sm" onClick={() => toast.success("City exported", { description: `${city.name} configuration has been exported.` })}>
            <FileOutput className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm" onClick={handleToggleStatus}>
            {city.status === 'active' ? (
              <>
                <Pause className="h-4 w-4 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Activate
              </>
            )}
          </Button>
          <Button variant="default" size="sm">
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
        </div>
        
        <Separator className="my-4" />
        
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid grid-cols-5 mb-4">
            <TabsTrigger value="overview">
              <BarChart3 className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="map">
              <Map className="h-4 w-4 mr-2" />
              Map & Boundaries
            </TabsTrigger>
            <TabsTrigger value="sources">
              <Database className="h-4 w-4 mr-2" />
              Data Sources
            </TabsTrigger>
            <TabsTrigger value="metrics">
              <LineChart className="h-4 w-4 mr-2" />
              Metrics
            </TabsTrigger>
            <TabsTrigger value="schedule">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Data Completeness</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="bg-muted h-2 w-full rounded-full">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${city.completeness}%` }} 
                      />
                    </div>
                    <span className="font-medium">{city.completeness}%</span>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Key Statistics</h3>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    <div className="border rounded-md p-3">
                      <div className="text-sm text-muted-foreground">Active Metrics</div>
                      <div className="text-xl font-semibold">{city.activeMetrics}</div>
                    </div>
                    <div className="border rounded-md p-3">
                      <div className="text-sm text-muted-foreground">Last Updated</div>
                      <div className="text-xl font-semibold">{city.lastUpdated}</div>
                    </div>
                    <div className="border rounded-md p-3">
                      <div className="text-sm text-muted-foreground">Update Frequency</div>
                      <div className="text-xl font-semibold">{city.frequency}</div>
                    </div>
                    <div className="border rounded-md p-3">
                      <div className="text-sm text-muted-foreground">Data Sources</div>
                      <div className="text-xl font-semibold">{city.sources || "8"}</div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Description</h3>
                  <p className="text-sm mt-2">
                    {city.description || "This city is configured to collect safety data on a regular basis. The city has been active since January 2024 and is currently monitoring 12 safety metrics."}
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Recent Activity</h3>
                  <div className="border rounded-md p-3 mt-2 space-y-3">
                    <div className="border-b pb-2">
                      <div className="text-xs text-muted-foreground">Today, 10:23 AM</div>
                      <div className="text-sm">Data collection completed</div>
                    </div>
                    <div className="border-b pb-2">
                      <div className="text-xs text-muted-foreground">Yesterday, 2:45 PM</div>
                      <div className="text-sm">Configuration updated</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">3 days ago</div>
                      <div className="text-sm">New data source added</div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Collection Schedule Summary</h3>
                  <div className="border rounded-md p-3 mt-2">
                    <div className="text-sm mb-2">
                      <span className="font-medium">Daily:</span> 3 metrics
                    </div>
                    <div className="text-sm mb-2">
                      <span className="font-medium">Weekly:</span> 5 metrics
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Monthly:</span> 4 metrics
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="map">
            <div className="border rounded-md p-6 text-center h-80 flex items-center justify-center bg-slate-100">
              <div>
                <h3 className="font-medium text-lg mb-2">Map & Boundaries View Coming Soon</h3>
                <p className="text-muted-foreground">
                  This view will display an interactive map with city boundaries and neighborhood divisions.
                </p>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="sources">
            <div className="border rounded-md p-6 text-center h-80 flex items-center justify-center">
              <div>
                <h3 className="font-medium text-lg mb-2">Data Sources View Coming Soon</h3>
                <p className="text-muted-foreground">
                  This view will display the data sources associated with this city and their status.
                </p>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="metrics">
            <div className="border rounded-md p-6 text-center h-80 flex items-center justify-center">
              <div>
                <h3 className="font-medium text-lg mb-2">Metrics Configuration View Coming Soon</h3>
                <p className="text-muted-foreground">
                  This view will display the metrics configured for this city and allow for customization.
                </p>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="schedule">
            <div className="border rounded-md p-6 text-center h-80 flex items-center justify-center">
              <div>
                <h3 className="font-medium text-lg mb-2">Collection Schedule View Coming Soon</h3>
                <p className="text-muted-foreground">
                  This view will display the collection schedule for this city and allow for configuration.
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
