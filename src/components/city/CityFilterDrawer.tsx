
import React, { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

interface CityFilterDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CityFilterDrawer = ({ open, onOpenChange }: CityFilterDrawerProps) => {
  const [status, setStatus] = useState<string[]>(['active', 'inSetup', 'paused']);
  const [region, setRegion] = useState<string>('');
  const [priority, setPriority] = useState<string[]>(['high', 'medium', 'low']);
  const [completenessRange, setCompletenessRange] = useState<number[]>([0, 100]);
  
  const handleStatusChange = (value: string) => {
    if (status.includes(value)) {
      setStatus(status.filter((item) => item !== value));
    } else {
      setStatus([...status, value]);
    }
  };
  
  const handlePriorityChange = (value: string) => {
    if (priority.includes(value)) {
      setPriority(priority.filter((item) => item !== value));
    } else {
      setPriority([...priority, value]);
    }
  };
  
  const handleReset = () => {
    setStatus(['active', 'inSetup', 'paused']);
    setRegion('');
    setPriority(['high', 'medium', 'low']);
    setCompletenessRange([0, 100]);
  };
  
  const handleApply = () => {
    // In a real app, this would apply the filters to the city list
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Filter Cities</SheetTitle>
          <SheetDescription>
            Apply filters to narrow down the city list.
          </SheetDescription>
        </SheetHeader>
        
        <div className="py-6 space-y-6">
          <div className="space-y-3">
            <h3 className="text-sm font-medium">Status</h3>
            <div className="flex flex-col space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="status-active" 
                  checked={status.includes('active')} 
                  onCheckedChange={() => handleStatusChange('active')} 
                />
                <Label htmlFor="status-active">Active</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="status-inSetup" 
                  checked={status.includes('inSetup')} 
                  onCheckedChange={() => handleStatusChange('inSetup')} 
                />
                <Label htmlFor="status-inSetup">In Setup</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="status-paused" 
                  checked={status.includes('paused')} 
                  onCheckedChange={() => handleStatusChange('paused')} 
                />
                <Label htmlFor="status-paused">Paused</Label>
              </div>
            </div>
          </div>
          
          <Separator />
          
          <div className="space-y-3">
            <h3 className="text-sm font-medium">Region</h3>
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger>
                <SelectValue placeholder="Select region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Regions</SelectItem>
                <SelectItem value="northAmerica">North America</SelectItem>
                <SelectItem value="southAmerica">South America</SelectItem>
                <SelectItem value="europe">Europe</SelectItem>
                <SelectItem value="asia">Asia</SelectItem>
                <SelectItem value="africa">Africa</SelectItem>
                <SelectItem value="oceania">Oceania</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Separator />
          
          <div className="space-y-3">
            <h3 className="text-sm font-medium">Priority</h3>
            <div className="flex flex-col space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="priority-high" 
                  checked={priority.includes('high')} 
                  onCheckedChange={() => handlePriorityChange('high')} 
                />
                <Label htmlFor="priority-high">High</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="priority-medium" 
                  checked={priority.includes('medium')} 
                  onCheckedChange={() => handlePriorityChange('medium')} 
                />
                <Label htmlFor="priority-medium">Medium</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="priority-low" 
                  checked={priority.includes('low')} 
                  onCheckedChange={() => handlePriorityChange('low')} 
                />
                <Label htmlFor="priority-low">Low</Label>
              </div>
            </div>
          </div>
          
          <Separator />
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium">Data Completeness</h3>
              <span className="text-sm">
                {completenessRange[0]}% - {completenessRange[1]}%
              </span>
            </div>
            <Slider
              min={0}
              max={100}
              step={1}
              value={completenessRange}
              onValueChange={setCompletenessRange}
              className="my-4"
            />
          </div>
        </div>
        
        <SheetFooter className="flex flex-col sm:flex-row gap-2 sm:justify-between sm:space-x-2">
          <Button variant="outline" onClick={handleReset} className="w-full sm:w-auto">
            Reset Filters
          </Button>
          <Button onClick={handleApply} className="w-full sm:w-auto">
            Apply Filters
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
