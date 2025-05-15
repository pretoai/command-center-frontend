
import React, { useState } from 'react';
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { format } from "date-fns";
import { toast } from "@/hooks/use-toast";

interface FilterValues {
  status: string[];
  type: string[];
  dateRange: {
    from?: Date;
    to?: Date;
  };
  cities: string[];
  metrics: string[];
  users: string[];
  priority: string[];
  duration: [number, number];
}

interface AdvancedFilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters: (filters: FilterValues) => void;
}

export const AdvancedFilterPanel: React.FC<AdvancedFilterPanelProps> = ({
  isOpen,
  onClose,
  onApplyFilters
}) => {
  // Mock data
  const cities = ["San Francisco", "New York", "Chicago", "Los Angeles", "Miami", "Seattle"];
  const metrics = ["Crime Rate", "Emergency Response", "Street Lighting", "Traffic Safety", "Public Transit"];
  const users = ["John Smith", "Jane Doe", "Robert Johnson", "Elizabeth Taylor", "System"];
  
  const [filters, setFilters] = useState<FilterValues>({
    status: [],
    type: [],
    dateRange: {},
    cities: [],
    metrics: [],
    users: [],
    priority: [],
    duration: [0, 180] // In minutes
  });

  const handleCheckboxChange = (field: keyof Pick<FilterValues, "status" | "type" | "cities" | "metrics" | "users" | "priority">, value: string) => {
    setFilters(prev => {
      const currentValues = prev[field];
      if (Array.isArray(currentValues)) {
        return {
          ...prev,
          [field]: currentValues.includes(value)
            ? currentValues.filter(item => item !== value)
            : [...currentValues, value]
        };
      }
      return prev;
    });
  };

  const handleReset = () => {
    setFilters({
      status: [],
      type: [],
      dateRange: {},
      cities: [],
      metrics: [],
      users: [],
      priority: [],
      duration: [0, 180]
    });
    toast({
      title: "Filters Reset",
      description: "All filters have been cleared"
    });
  };

  const handleApply = () => {
    onApplyFilters(filters);
    onClose();
    toast({
      title: "Filters Applied",
      description: "Job list has been filtered according to your criteria"
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Advanced Filters</SheetTitle>
          <SheetDescription>
            Filter jobs by multiple criteria
          </SheetDescription>
        </SheetHeader>
        
        <div className="py-6 space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Job Status</h3>
            <div className="grid grid-cols-2 gap-2">
              {['Scheduled', 'Queued', 'Running', 'Completed', 'Failed', 'Cancelled'].map((status) => (
                <div key={status} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`status-${status}`} 
                    checked={filters.status.includes(status)}
                    onCheckedChange={() => handleCheckboxChange('status', status)}
                  />
                  <label
                    htmlFor={`status-${status}`}
                    className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {status}
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Job Type</h3>
            <div className="grid grid-cols-2 gap-2">
              {['Single Source', 'Multiple Source', 'Full City Update', 'Full Metric Update', 'Custom'].map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`type-${type}`}
                    checked={filters.type.includes(type)}
                    onCheckedChange={() => handleCheckboxChange('type', type)}
                  />
                  <label
                    htmlFor={`type-${type}`}
                    className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {type}
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Date Range</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="date-from">From</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className="w-full justify-start text-left font-normal"
                    >
                      {filters.dateRange.from ? (
                        format(filters.dateRange.from, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={filters.dateRange.from}
                      onSelect={(date) => setFilters(prev => ({
                        ...prev,
                        dateRange: { ...prev.dateRange, from: date }
                      }))}
                      initialFocus
                      className="p-3 pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-1">
                <Label htmlFor="date-to">To</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className="w-full justify-start text-left font-normal"
                    >
                      {filters.dateRange.to ? (
                        format(filters.dateRange.to, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={filters.dateRange.to}
                      onSelect={(date) => setFilters(prev => ({
                        ...prev,
                        dateRange: { ...prev.dateRange, to: date }
                      }))}
                      initialFocus
                      className="p-3 pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Cities</h3>
            <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
              {cities.map((city) => (
                <div key={city} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`city-${city}`}
                    checked={filters.cities.includes(city)}
                    onCheckedChange={() => handleCheckboxChange('cities', city)}
                  />
                  <label
                    htmlFor={`city-${city}`}
                    className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {city}
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Metrics</h3>
            <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
              {metrics.map((metric) => (
                <div key={metric} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`metric-${metric}`}
                    checked={filters.metrics.includes(metric)}
                    onCheckedChange={() => handleCheckboxChange('metrics', metric)}
                  />
                  <label
                    htmlFor={`metric-${metric}`}
                    className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {metric}
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Created By</h3>
            <div className="grid grid-cols-1 gap-2">
              {users.map((user) => (
                <div key={user} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`user-${user}`}
                    checked={filters.users.includes(user)}
                    onCheckedChange={() => handleCheckboxChange('users', user)}
                  />
                  <label
                    htmlFor={`user-${user}`}
                    className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {user}
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Priority Level</h3>
            <div className="grid grid-cols-2 gap-2">
              {['Critical', 'High', 'Medium', 'Low'].map((priority) => (
                <div key={priority} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`priority-${priority}`}
                    checked={filters.priority.includes(priority)}
                    onCheckedChange={() => handleCheckboxChange('priority', priority)}
                  />
                  <label
                    htmlFor={`priority-${priority}`}
                    className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {priority}
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between">
              <h3 className="text-sm font-medium">Duration (minutes)</h3>
              <span className="text-sm text-muted-foreground">
                {filters.duration[0]} - {filters.duration[1]}
              </span>
            </div>
            <Slider
              value={filters.duration}
              onValueChange={(value) => setFilters(prev => ({
                ...prev, 
                duration: [value[0], value[1]]
              }))}
              min={0}
              max={180}
              step={5}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0m</span>
              <span>60m</span>
              <span>120m</span>
              <span>180m</span>
            </div>
          </div>
        </div>
        
        <SheetFooter>
          <div className="flex justify-between w-full">
            <Button variant="outline" onClick={handleReset}>Reset All</Button>
            <Button onClick={handleApply}>Apply Filters</Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
