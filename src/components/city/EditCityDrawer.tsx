
import React, { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { City } from "@/types/city";
import { toast } from "sonner";

interface EditCityDrawerProps {
  city: City | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCityUpdated?: (city: City) => void;
}

export const EditCityDrawer = ({ city, open, onOpenChange, onCityUpdated }: EditCityDrawerProps) => {
  const [name, setName] = useState(city?.name || '');
  const [country, setCountry] = useState(city?.country || '');
  const [region, setRegion] = useState(city?.region || '');
  const [status, setStatus] = useState<"active" | "inSetup" | "paused">(city?.status || 'active');
  const [priority, setPriority] = useState<"high" | "medium" | "low">(city?.priority || 'medium');
  const [description, setDescription] = useState(city?.description || "");
  
  React.useEffect(() => {
    if (city) {
      setName(city.name);
      setCountry(city.country);
      setRegion(city.region);
      setStatus(city.status);
      setPriority(city.priority);
      setDescription(city.description || "");
    }
  }, [city]);
  
  const handleSave = () => {
    if (!city) return;
    
    const updatedCity: City = {
      ...city,
      name,
      country,
      region,
      status,
      priority,
      description,
    };
    
    if (onCityUpdated) {
      onCityUpdated(updatedCity);
    }
    
    toast.success("City updated", {
      description: `${name} has been updated successfully.`
    });
    onOpenChange(false);
  };
  
  if (!city) return null;
  
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-xl w-full overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Edit City</SheetTitle>
          <SheetDescription>
            Make changes to the city configuration and save when done.
          </SheetDescription>
        </SheetHeader>
        
        <Tabs defaultValue="basic" className="mt-6">
          <TabsList className="grid grid-cols-4 mb-4">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="geography">Geography</TabsTrigger>
            <TabsTrigger value="data">Data Config</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
          </TabsList>
          
          <TabsContent value="basic" className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">City Name</label>
              <Input 
                id="name" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="country" className="text-sm font-medium">Country</label>
                <Input 
                  id="country" 
                  value={country} 
                  onChange={(e) => setCountry(e.target.value)} 
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="region" className="text-sm font-medium">Region</label>
                <Input 
                  id="region" 
                  value={region} 
                  onChange={(e) => setRegion(e.target.value)} 
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="status" className="text-sm font-medium">Status</label>
                <Select 
                  value={status} 
                  onValueChange={(value: "active" | "inSetup" | "paused") => setStatus(value)}
                >
                  <SelectTrigger id="status">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inSetup">In Setup</SelectItem>
                    <SelectItem value="paused">Paused</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label htmlFor="priority" className="text-sm font-medium">Priority</label>
                <Select 
                  value={priority} 
                  onValueChange={(value: "high" | "medium" | "low") => setPriority(value)}
                >
                  <SelectTrigger id="priority">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="description" className="text-sm font-medium">Description</label>
              <Textarea 
                id="description" 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                rows={4}
              />
            </div>
          </TabsContent>
          
          <TabsContent value="geography" className="min-h-[400px] flex items-center justify-center border rounded-md">
            <div className="text-center p-6">
              <h3 className="font-medium text-lg mb-2">Geographic Configuration Coming Soon</h3>
              <p className="text-muted-foreground">
                This tab will allow for boundary selection, coordinate inputs, and neighborhood definition.
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="data" className="min-h-[400px] flex items-center justify-center border rounded-md">
            <div className="text-center p-6">
              <h3 className="font-medium text-lg mb-2">Data Source Configuration Coming Soon</h3>
              <p className="text-muted-foreground">
                This tab will allow for data source selection and metric configuration.
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="schedule" className="min-h-[400px] flex items-center justify-center border rounded-md">
            <div className="text-center p-6">
              <h3 className="font-medium text-lg mb-2">Collection Schedule Coming Soon</h3>
              <p className="text-muted-foreground">
                This tab will allow for collection frequency and schedule configuration.
              </p>
            </div>
          </TabsContent>
        </Tabs>
        
        <Separator className="my-6" />
        
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save Changes
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};
