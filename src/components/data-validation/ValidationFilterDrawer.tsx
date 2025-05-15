
import React, { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertCircle, AlertTriangle, AlertOctagon, FilterX } from "lucide-react";

interface ValidationFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ValidationFilterDrawer: React.FC<ValidationFilterDrawerProps> = ({
  isOpen,
  onClose
}) => {
  // Severity filters
  const [severityFilters, setSeverityFilters] = useState({
    critical: true,
    high: true,
    medium: true,
    low: true
  });
  
  // Status filters
  const [statusFilters, setStatusFilters] = useState({
    new: true,
    inReview: true,
    needsMoreData: true,
    validated: false,
    rejected: false
  });
  
  // Data type filters
  const [dataTypeFilters, setDataTypeFilters] = useState([
    { id: 'crime', label: 'Crime Rate', checked: true },
    { id: 'emergency', label: 'Emergency Response', checked: true },
    { id: 'lighting', label: 'Street Lighting', checked: true },
    { id: 'traffic', label: 'Traffic Safety', checked: true },
    { id: 'transit', label: 'Public Transit', checked: true }
  ]);
  
  // Source filters
  const [sourceFilters, setSourceFilters] = useState([
    { id: 'police', label: 'Police Department', checked: true },
    { id: 'emergency', label: 'Emergency Services', checked: true },
    { id: 'publicWorks', label: 'Public Works', checked: true },
    { id: 'transportation', label: 'Transportation Dept', checked: true },
    { id: 'transit', label: 'Transit Authority', checked: true }
  ]);
  
  // Location filters
  const [locationFilters, setLocationFilters] = useState([
    { id: 'sf', label: 'San Francisco', checked: true },
    { id: 'nyc', label: 'New York', checked: true },
    { id: 'chicago', label: 'Chicago', checked: true },
    { id: 'la', label: 'Los Angeles', checked: true },
    { id: 'miami', label: 'Miami', checked: true }
  ]);
  
  // Time range filter
  const [timeRange, setTimeRange] = useState<[number, number]>([0, 7]); // Days ago
  
  // Change magnitude filter
  const [changeMagnitude, setChangeMagnitude] = useState<[number, number]>([0, 100]); // Percentage
  
  // Assigned to filter
  const [assignmentFilter, setAssignmentFilter] = useState('any'); // 'any', 'assigned', 'unassigned', 'me'
  
  const handleSeverityChange = (key: string, checked: boolean) => {
    setSeverityFilters(prev => ({ ...prev, [key]: checked }));
  };
  
  const handleStatusChange = (key: string, checked: boolean) => {
    setStatusFilters(prev => ({ ...prev, [key]: checked }));
  };
  
  const handleDataTypeFilterChange = (id: string, checked: boolean) => {
    setDataTypeFilters(prev => 
      prev.map(item => item.id === id ? { ...item, checked } : item)
    );
  };
  
  const handleSourceFilterChange = (id: string, checked: boolean) => {
    setSourceFilters(prev => 
      prev.map(item => item.id === id ? { ...item, checked } : item)
    );
  };
  
  const handleLocationFilterChange = (id: string, checked: boolean) => {
    setLocationFilters(prev => 
      prev.map(item => item.id === id ? { ...item, checked } : item)
    );
  };
  
  const handleTimeRangeChange = (value: number[]) => {
    setTimeRange([value[0], value[1]] as [number, number]);
  };
  
  const handleChangeMagnitudeChange = (value: number[]) => {
    setChangeMagnitude([value[0], value[1]] as [number, number]);
  };
  
  const resetFilters = () => {
    setSeverityFilters({
      critical: true,
      high: true,
      medium: true,
      low: true
    });
    
    setStatusFilters({
      new: true,
      inReview: true,
      needsMoreData: true,
      validated: false,
      rejected: false
    });
    
    setDataTypeFilters(dataTypeFilters.map(item => ({ ...item, checked: true })));
    setSourceFilters(sourceFilters.map(item => ({ ...item, checked: true })));
    setLocationFilters(locationFilters.map(item => ({ ...item, checked: true })));
    
    setTimeRange([0, 7]);
    setChangeMagnitude([0, 100]);
    setAssignmentFilter('any');
  };
  
  const applyFilters = () => {
    // In a real app, this would send the filter state to a parent component
    // or dispatch an action to update the filtered items
    onClose();
  };
  
  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader className="pb-4">
          <SheetTitle className="flex items-center">
            <FilterX className="mr-2 h-5 w-5" /> Filter Validation Items
          </SheetTitle>
          <SheetDescription>
            Narrow down the validation queue by applying filters
          </SheetDescription>
        </SheetHeader>
        
        <ScrollArea className="h-[calc(100vh-180px)] pr-4">
          <div className="space-y-6">
            {/* Severity Section */}
            <div>
              <h3 className="text-sm font-medium mb-3">Severity</h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="severity-critical" 
                    checked={severityFilters.critical}
                    onCheckedChange={(checked) => handleSeverityChange('critical', !!checked)}
                  />
                  <Label htmlFor="severity-critical" className="flex items-center">
                    <AlertOctagon className="h-4 w-4 text-red-500 mr-1" />
                    Critical
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="severity-high" 
                    checked={severityFilters.high}
                    onCheckedChange={(checked) => handleSeverityChange('high', !!checked)}
                  />
                  <Label htmlFor="severity-high" className="flex items-center">
                    <AlertCircle className="h-4 w-4 text-orange-500 mr-1" />
                    High
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="severity-medium" 
                    checked={severityFilters.medium}
                    onCheckedChange={(checked) => handleSeverityChange('medium', !!checked)}
                  />
                  <Label htmlFor="severity-medium" className="flex items-center">
                    <AlertTriangle className="h-4 w-4 text-yellow-500 mr-1" />
                    Medium
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="severity-low" 
                    checked={severityFilters.low}
                    onCheckedChange={(checked) => handleSeverityChange('low', !!checked)}
                  />
                  <Label htmlFor="severity-low" className="flex items-center">
                    <AlertCircle className="h-4 w-4 text-blue-500 mr-1" />
                    Low
                  </Label>
                </div>
              </div>
            </div>
            
            <Separator />
            
            {/* Status Section */}
            <div>
              <h3 className="text-sm font-medium mb-3">Status</h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="status-new" 
                    checked={statusFilters.new}
                    onCheckedChange={(checked) => handleStatusChange('new', !!checked)}
                  />
                  <Label htmlFor="status-new">New</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="status-inReview" 
                    checked={statusFilters.inReview}
                    onCheckedChange={(checked) => handleStatusChange('inReview', !!checked)}
                  />
                  <Label htmlFor="status-inReview">In Review</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="status-needsMoreData" 
                    checked={statusFilters.needsMoreData}
                    onCheckedChange={(checked) => handleStatusChange('needsMoreData', !!checked)}
                  />
                  <Label htmlFor="status-needsMoreData">Needs More Data</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="status-validated" 
                    checked={statusFilters.validated}
                    onCheckedChange={(checked) => handleStatusChange('validated', !!checked)}
                  />
                  <Label htmlFor="status-validated">Validated</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="status-rejected" 
                    checked={statusFilters.rejected}
                    onCheckedChange={(checked) => handleStatusChange('rejected', !!checked)}
                  />
                  <Label htmlFor="status-rejected">Rejected</Label>
                </div>
              </div>
            </div>
            
            <Separator />
            
            {/* Data Type Section */}
            <div>
              <h3 className="text-sm font-medium mb-3">Data Type</h3>
              <div className="space-y-2">
                {dataTypeFilters.map(type => (
                  <div key={type.id} className="flex items-center space-x-2">
                    <Checkbox 
                      id={`data-type-${type.id}`} 
                      checked={type.checked}
                      onCheckedChange={(checked) => handleDataTypeFilterChange(type.id, !!checked)}
                    />
                    <Label htmlFor={`data-type-${type.id}`}>{type.label}</Label>
                  </div>
                ))}
              </div>
            </div>
            
            <Separator />
            
            {/* Time Range Section */}
            <div>
              <h3 className="text-sm font-medium mb-3">Time Range (Last {timeRange[1]} Days)</h3>
              <Slider 
                min={1} 
                max={30} 
                step={1} 
                value={[timeRange[1]]}
                onValueChange={(values) => setTimeRange([0, values[0]])}
                className="my-4"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <div>1 day</div>
                <div>30 days</div>
              </div>
            </div>
            
            <Separator />
            
            {/* Change Magnitude Section */}
            <div>
              <h3 className="text-sm font-medium mb-3">
                Change Magnitude ({changeMagnitude[0]}% - {changeMagnitude[1]}%)
              </h3>
              <Slider 
                min={0} 
                max={100} 
                step={5} 
                value={[changeMagnitude[0], changeMagnitude[1]]}
                onValueChange={(values) => setChangeMagnitude([values[0], values[1]])}
                className="my-4"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <div>0%</div>
                <div>100%</div>
              </div>
            </div>
            
            <Separator />
            
            {/* Assignment Filter Section */}
            <div>
              <h3 className="text-sm font-medium mb-3">Assigned To</h3>
              <RadioGroup 
                value={assignmentFilter}
                onValueChange={setAssignmentFilter}
                className="space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="any" id="assigned-any" />
                  <Label htmlFor="assigned-any">Any</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="assigned" id="assigned-yes" />
                  <Label htmlFor="assigned-yes">Assigned Only</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="unassigned" id="assigned-no" />
                  <Label htmlFor="assigned-no">Unassigned Only</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="me" id="assigned-me" />
                  <Label htmlFor="assigned-me">Assigned to Me</Label>
                </div>
              </RadioGroup>
            </div>
            
            <Separator />
            
            {/* Source and Location filters - collapsible sections */}
            <div className="space-y-4">
              <details className="group">
                <summary className="flex justify-between items-center font-medium cursor-pointer list-none">
                  <h3 className="text-sm font-medium">Sources</h3>
                  <span className="transition group-open:rotate-180">▾</span>
                </summary>
                <div className="space-y-2 mt-2">
                  {sourceFilters.map(source => (
                    <div key={source.id} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`source-${source.id}`} 
                        checked={source.checked}
                        onCheckedChange={(checked) => handleSourceFilterChange(source.id, !!checked)}
                      />
                      <Label htmlFor={`source-${source.id}`}>{source.label}</Label>
                    </div>
                  ))}
                </div>
              </details>
              
              <Separator />
              
              <details className="group">
                <summary className="flex justify-between items-center font-medium cursor-pointer list-none">
                  <h3 className="text-sm font-medium">Locations</h3>
                  <span className="transition group-open:rotate-180">▾</span>
                </summary>
                <div className="space-y-2 mt-2">
                  {locationFilters.map(location => (
                    <div key={location.id} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`location-${location.id}`} 
                        checked={location.checked}
                        onCheckedChange={(checked) => handleLocationFilterChange(location.id, !!checked)}
                      />
                      <Label htmlFor={`location-${location.id}`}>{location.label}</Label>
                    </div>
                  ))}
                </div>
              </details>
            </div>
          </div>
        </ScrollArea>
        
        <SheetFooter className="mt-6 border-t pt-4">
          <div className="flex justify-between w-full">
            <Button variant="outline" onClick={resetFilters}>
              Reset Filters
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={onClose}>Cancel</Button>
              <Button onClick={applyFilters}>Apply Filters</Button>
            </div>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
