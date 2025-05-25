
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Map, 
  MapPin, 
  Upload, 
  Download, 
  Edit, 
  Trash2, 
  Plus,
  Save,
  RotateCcw
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface GeographicBoundaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  cityId: string;
  cityName: string;
}

export const GeographicBoundaryModal: React.FC<GeographicBoundaryModalProps> = ({
  isOpen,
  onClose,
  cityId,
  cityName
}) => {
  const [activeTab, setActiveTab] = useState('boundaries');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string | null>(null);

  // Mock boundary data
  const boundaries = {
    city: {
      coordinates: "40.7128,-74.0060",
      area: "302.6 sq mi",
      perimeter: "283.4 mi"
    },
    neighborhoods: [
      { id: '1', name: 'Downtown', area: '12.3 sq mi', population: 45000, coordinates: '40.7589,-73.9851' },
      { id: '2', name: 'Riverside', area: '18.7 sq mi', population: 62000, coordinates: '40.7831,-73.9712' },
      { id: '3', name: 'Industrial District', area: '8.9 sq mi', population: 15000, coordinates: '40.7505,-73.9934' }
    ]
  };

  const handleSaveBoundaries = () => {
    toast({
      title: "Boundaries Saved",
      description: "Geographic boundaries have been updated successfully.",
    });
  };

  const handleImportBoundaries = () => {
    toast({
      title: "Import Started",
      description: "Importing boundary data from file...",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-6xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Map className="h-5 w-5" />
            Geographic Boundaries - {cityName}
          </DialogTitle>
          <DialogDescription>
            Define and manage city boundaries and neighborhood divisions
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="boundaries">City Boundaries</TabsTrigger>
            <TabsTrigger value="neighborhoods">Neighborhoods</TabsTrigger>
            <TabsTrigger value="points">Key Points</TabsTrigger>
            <TabsTrigger value="import">Import/Export</TabsTrigger>
          </TabsList>

          <TabsContent value="boundaries" className="space-y-4">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Boundary Definition</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Center Coordinates</Label>
                      <Input 
                        value={boundaries.city.coordinates} 
                        placeholder="40.7128,-74.0060"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label>Total Area</Label>
                        <Input value={boundaries.city.area} readOnly />
                      </div>
                      <div className="space-y-2">
                        <Label>Perimeter</Label>
                        <Input value={boundaries.city.perimeter} readOnly />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Boundary
                      </Button>
                      <Button variant="outline" size="sm">
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Reset
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Boundary Tools</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      <Edit className="h-4 w-4 mr-2" />
                      Draw Custom Boundary
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <MapPin className="h-4 w-4 mr-2" />
                      Auto-detect from Address
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Upload className="h-4 w-4 mr-2" />
                      Import from GeoJSON
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-muted rounded-lg p-4 flex items-center justify-center">
                <div className="text-center">
                  <Map className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Interactive Map</p>
                  <p className="text-sm text-muted-foreground">City boundary visualization and editing tools</p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="neighborhoods" className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">Neighborhoods</h3>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Neighborhood
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {boundaries.neighborhoods.map((neighborhood) => (
                <Card 
                  key={neighborhood.id}
                  className={`cursor-pointer transition-colors ${
                    selectedNeighborhood === neighborhood.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedNeighborhood(neighborhood.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{neighborhood.name}</CardTitle>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Area:</span>
                        <span>{neighborhood.area}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Population:</span>
                        <span>{neighborhood.population.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Center:</span>
                        <span className="font-mono text-xs">{neighborhood.coordinates}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {selectedNeighborhood && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Neighborhood Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Name</Label>
                      <Input value="Downtown" />
                    </div>
                    <div className="space-y-2">
                      <Label>Type</Label>
                      <Input value="Commercial" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea 
                      placeholder="Description of the neighborhood..."
                      rows={3}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm">
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                    <Button variant="outline" size="sm">
                      <Map className="h-4 w-4 mr-2" />
                      Edit Boundary
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="points" className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">Key Points of Interest</h3>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Point
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    City Hall
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div><strong>Type:</strong> Government</div>
                    <div><strong>Address:</strong> 123 Main Street</div>
                    <div><strong>Coordinates:</strong> 40.7589,-73.9851</div>
                    <Badge variant="secondary">Primary</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Central Hospital
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div><strong>Type:</strong> Healthcare</div>
                    <div><strong>Address:</strong> 456 Health Avenue</div>
                    <div><strong>Coordinates:</strong> 40.7505,-73.9934</div>
                    <Badge variant="secondary">Critical</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="import" className="space-y-4">
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Import Boundaries</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Drag and drop boundary files here
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Supports GeoJSON, Shapefile, KML
                    </p>
                    <Button variant="outline" size="sm" className="mt-2">
                      Browse Files
                    </Button>
                  </div>
                  <Button onClick={handleImportBoundaries} className="w-full">
                    <Upload className="h-4 w-4 mr-2" />
                    Import Boundaries
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Export Boundaries</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      <Download className="h-4 w-4 mr-2" />
                      Export as GeoJSON
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Download className="h-4 w-4 mr-2" />
                      Export as Shapefile
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Download className="h-4 w-4 mr-2" />
                      Export as KML
                    </Button>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Exported files include city boundaries, neighborhoods, and key points
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSaveBoundaries}>
            <Save className="h-4 w-4 mr-2" />
            Save Boundaries
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
