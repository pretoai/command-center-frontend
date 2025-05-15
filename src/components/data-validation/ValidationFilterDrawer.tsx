
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { DateRange } from "react-day-picker";

interface ValidationFilterDrawerProps {
  onApplyFilters: (filters: FilterOptions) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

interface FilterOptions {
  severity: string[];
  status: string[];
  dataType: string;
  location: string;
  source: string;
  dateRange: DateRange | undefined;
  assignee: string;
  changeMagnitude: [number, number];
}

export const ValidationFilterDrawer: React.FC<ValidationFilterDrawerProps> = ({ 
  onApplyFilters,
  isOpen = false,
  onClose = () => {}
}) => {
  const [filters, setFilters] = useState<FilterOptions>({
    severity: [],
    status: [],
    dataType: '',
    location: '',
    source: '',
    dateRange: undefined,
    assignee: '',
    changeMagnitude: [0, 100]
  });

  const handleSeverityChange = (severity: string, checked: boolean) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      severity: checked 
        ? [...prevFilters.severity, severity] 
        : prevFilters.severity.filter(s => s !== severity)
    }));
  };

  const handleStatusChange = (status: string, checked: boolean) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      status: checked 
        ? [...prevFilters.status, status] 
        : prevFilters.status.filter(s => s !== status)
    }));
  };

  const handleReset = () => {
    setFilters({
      severity: [],
      status: [],
      dataType: '',
      location: '',
      source: '',
      dateRange: undefined,
      assignee: '',
      changeMagnitude: [0, 100]
    });
  };

  const handleApply = () => {
    onApplyFilters(filters);
    if (onClose) {
      onClose();
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Filter Validation Items</SheetTitle>
          <SheetDescription>
            Apply filters to narrow down the validation items
          </SheetDescription>
        </SheetHeader>
        
        <div className="py-6 space-y-8">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Severity</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="severity-critical" 
                  checked={filters.severity.includes('Critical')}
                  onCheckedChange={(checked) => handleSeverityChange('Critical', checked === true)}
                />
                <Label htmlFor="severity-critical">Critical</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="severity-high" 
                  checked={filters.severity.includes('High')}
                  onCheckedChange={(checked) => handleSeverityChange('High', checked === true)}
                />
                <Label htmlFor="severity-high">High</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="severity-medium" 
                  checked={filters.severity.includes('Medium')}
                  onCheckedChange={(checked) => handleSeverityChange('Medium', checked === true)}
                />
                <Label htmlFor="severity-medium">Medium</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="severity-low" 
                  checked={filters.severity.includes('Low')}
                  onCheckedChange={(checked) => handleSeverityChange('Low', checked === true)}
                />
                <Label htmlFor="severity-low">Low</Label>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Status</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="status-new" 
                  checked={filters.status.includes('New')}
                  onCheckedChange={(checked) => handleStatusChange('New', checked === true)}
                />
                <Label htmlFor="status-new">New</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="status-in-review" 
                  checked={filters.status.includes('In Review')}
                  onCheckedChange={(checked) => handleStatusChange('In Review', checked === true)}
                />
                <Label htmlFor="status-in-review">In Review</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="status-needs-more-data" 
                  checked={filters.status.includes('Needs More Data')}
                  onCheckedChange={(checked) => handleStatusChange('Needs More Data', checked === true)}
                />
                <Label htmlFor="status-needs-more-data">Needs More Data</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="status-validated" 
                  checked={filters.status.includes('Validated')}
                  onCheckedChange={(checked) => handleStatusChange('Validated', checked === true)}
                />
                <Label htmlFor="status-validated">Validated</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="status-rejected" 
                  checked={filters.status.includes('Rejected')}
                  onCheckedChange={(checked) => handleStatusChange('Rejected', checked === true)}
                />
                <Label htmlFor="status-rejected">Rejected</Label>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Data Type</h3>
            <Select 
              value={filters.dataType} 
              onValueChange={(value) => setFilters(prev => ({ ...prev, dataType: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select data type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Data Types</SelectItem>
                <SelectItem value="Crime Rate">Crime Rate</SelectItem>
                <SelectItem value="Emergency Response Time">Emergency Response Time</SelectItem>
                <SelectItem value="Street Lighting">Street Lighting</SelectItem>
                <SelectItem value="Traffic Safety">Traffic Safety</SelectItem>
                <SelectItem value="Public Transit Safety">Public Transit Safety</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Location</h3>
            <Input 
              placeholder="Enter location name" 
              value={filters.location}
              onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
            />
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Source</h3>
            <Select 
              value={filters.source} 
              onValueChange={(value) => setFilters(prev => ({ ...prev, source: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Sources</SelectItem>
                <SelectItem value="Police Department API">Police Department API</SelectItem>
                <SelectItem value="Emergency Services Database">Emergency Services Database</SelectItem>
                <SelectItem value="Public Works Department">Public Works Department</SelectItem>
                <SelectItem value="Transportation Department">Transportation Department</SelectItem>
                <SelectItem value="Transit Authority">Transit Authority</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Date Range</h3>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.dateRange?.from ? (
                    filters.dateRange.to ? (
                      <>
                        {format(filters.dateRange.from, "LLL dd, y")} -{" "}
                        {format(filters.dateRange.to, "LLL dd, y")}
                      </>
                    ) : (
                      format(filters.dateRange.from, "LLL dd, y")
                    )
                  ) : (
                    <span>Pick a date range</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={filters.dateRange?.from}
                  selected={filters.dateRange}
                  onSelect={(range: DateRange | undefined) => 
                    setFilters(prev => ({ ...prev, dateRange: range }))
                  }
                />
              </PopoverContent>
            </Popover>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Assignee</h3>
            <Select 
              value={filters.assignee} 
              onValueChange={(value) => setFilters(prev => ({ ...prev, assignee: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select assignee" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Assignees</SelectItem>
                <SelectItem value="unassigned">Unassigned</SelectItem>
                <SelectItem value="John Smith">John Smith</SelectItem>
                <SelectItem value="Jane Doe">Jane Doe</SelectItem>
                <SelectItem value="Robert Johnson">Robert Johnson</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Change Magnitude</h3>
            <div className="px-2">
              <Slider
                defaultValue={[0, 100]}
                value={filters.changeMagnitude}
                onValueChange={(value: [number, number]) => 
                  setFilters(prev => ({ ...prev, changeMagnitude: value }))
                }
                max={200}
                step={1}
              />
              <div className="flex justify-between mt-2 text-sm">
                <span>{filters.changeMagnitude[0]}%</span>
                <span>{filters.changeMagnitude[1]}%</span>
              </div>
            </div>
          </div>
        </div>
        
        <SheetFooter>
          <Button variant="outline" onClick={handleReset}>Reset All</Button>
          <Button onClick={handleApply}>Apply Filters</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
