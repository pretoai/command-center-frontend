
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { MapPin, Layers, Ruler, Zap } from "lucide-react";
import { DataPoint } from './DataExplorerLogic';

interface GeospatialAnalysisModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: DataPoint[];
}

export const GeospatialAnalysisModal: React.FC<GeospatialAnalysisModalProps> = ({
  open,
  onOpenChange,
  data
}) => {
  const [analysisType, setAnalysisType] = useState('hotspots');
  const [radiusKm, setRadiusKm] = useState([5]);
  const [selectedMetric, setSelectedMetric] = useState('safety_index');

  const hotspots = [
    { id: 1, lat: 40.7128, lng: -74.0060, intensity: 0.9, area: 'Manhattan Financial District' },
    { id: 2, lat: 51.5074, lng: -0.1278, intensity: 0.7, area: 'Westminster' },
    { id: 3, lat: 35.6762, lng: 139.6503, intensity: 0.8, area: 'Shibuya' }
  ];

  const clusters = [
    { id: 1, center: [40.7128, -74.0060], radius: 2.5, points: 15, density: 'High' },
    { id: 2, center: [51.5074, -0.1278], radius: 1.8, points: 12, density: 'Medium' },
    { id: 3, center: [35.6762, 139.6503], radius: 3.2, points: 18, density: 'High' }
  ];

  const spatialStats = {
    totalArea: 2450.5,
    averageDensity: 12.3,
    spatialAutocorrelation: 0.73,
    moranI: 0.68
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Geospatial Analysis Dashboard
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="hotspots" className="flex-1">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="hotspots">Hotspot Analysis</TabsTrigger>
            <TabsTrigger value="clustering">Spatial Clustering</TabsTrigger>
            <TabsTrigger value="interpolation">Interpolation</TabsTrigger>
            <TabsTrigger value="statistics">Spatial Statistics</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[70vh] mt-4">
            <TabsContent value="hotspots" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <Card className="lg:col-span-1">
                  <CardHeader>
                    <CardTitle>Analysis Parameters</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Metric</Label>
                      <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="safety_index">Safety Index</SelectItem>
                          <SelectItem value="crime_rate">Crime Rate</SelectItem>
                          <SelectItem value="harassment_rate">Harassment Rate</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Search Radius (km)</Label>
                      <div className="mt-2">
                        <Slider
                          value={radiusKm}
                          onValueChange={setRadiusKm}
                          max={20}
                          min={1}
                          step={0.5}
                        />
                        <div className="text-sm text-muted-foreground mt-1">
                          {radiusKm[0]} km
                        </div>
                      </div>
                    </div>

                    <Button className="w-full">
                      <Zap className="h-4 w-4 mr-2" />
                      Run Hotspot Analysis
                    </Button>
                  </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Hotspot Map</CardTitle>
                  </CardHeader>
                  <CardContent className="h-96 flex items-center justify-center bg-muted rounded-lg">
                    <div className="text-center text-muted-foreground">
                      <MapPin className="h-12 w-12 mx-auto mb-2" />
                      <div>Interactive hotspot map would be rendered here</div>
                      <div className="text-sm">Showing intensity heat overlay</div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Detected Hotspots</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {hotspots.map((hotspot) => (
                      <div key={hotspot.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <div className="font-medium">{hotspot.area}</div>
                          <div className="text-sm text-muted-foreground">
                            {hotspot.lat.toFixed(4)}, {hotspot.lng.toFixed(4)}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={hotspot.intensity > 0.8 ? 'destructive' : hotspot.intensity > 0.6 ? 'default' : 'secondary'}>
                            {Math.round(hotspot.intensity * 100)}% intensity
                          </Badge>
                          <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-red-500"
                              style={{ width: `${hotspot.intensity * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="clustering" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="h-4 w-4" />
                    Spatial Clustering Results
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {clusters.map((cluster) => (
                      <div key={cluster.id} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-medium">Cluster {cluster.id}</div>
                          <Badge variant="outline">{cluster.points} points</Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Center:</span>
                            <div>{cluster.center[0].toFixed(4)}, {cluster.center[1].toFixed(4)}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Radius:</span>
                            <div>{cluster.radius} km</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Density:</span>
                            <Badge variant={cluster.density === 'High' ? 'default' : 'secondary'}>
                              {cluster.density}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="interpolation" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Ruler className="h-4 w-4" />
                    Spatial Interpolation
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Interpolation Method</Label>
                      <Select defaultValue="idw">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="idw">Inverse Distance Weighting</SelectItem>
                          <SelectItem value="kriging">Kriging</SelectItem>
                          <SelectItem value="spline">Spline</SelectItem>
                          <SelectItem value="rbf">Radial Basis Function</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Grid Resolution</Label>
                      <Select defaultValue="medium">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low (100m)</SelectItem>
                          <SelectItem value="medium">Medium (50m)</SelectItem>
                          <SelectItem value="high">High (25m)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
                    <div className="text-center text-muted-foreground">
                      <Layers className="h-12 w-12 mx-auto mb-2" />
                      <div>Interpolated surface visualization would be rendered here</div>
                      <div className="text-sm">Showing continuous value surface</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="statistics" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Spatial Statistics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span>Total Coverage Area</span>
                      <Badge variant="outline">{spatialStats.totalArea} km²</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Average Point Density</span>
                      <Badge variant="outline">{spatialStats.averageDensity}/km²</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Spatial Autocorrelation</span>
                      <Badge variant="outline">{spatialStats.spatialAutocorrelation}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Moran's I Index</span>
                      <Badge variant="outline">{spatialStats.moranI}</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Distribution Analysis</CardTitle>
                  </CardHeader>
                  <CardContent className="h-64 flex items-center justify-center bg-muted rounded-lg">
                    <div className="text-center text-muted-foreground">
                      <Ruler className="h-12 w-12 mx-auto mb-2" />
                      <div>Spatial distribution chart would be rendered here</div>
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
            Export Geospatial Report
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
