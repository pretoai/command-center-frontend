
import React, { useState } from 'react';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Filter } from "lucide-react";

interface FilterOptions {
  severity: string[];
  status: string[];
  dataType: string;
  location: string;
  source: string;
  dateRange: {
    from?: Date;
    to?: Date;
  };
  assignee: string;
  changeMagnitude: [number, number];
}

interface ValidationFilterDrawerProps {
  onApplyFilters: (filters: FilterOptions) => void;
}

export const ValidationFilterDrawer: React.FC<ValidationFilterDrawerProps> = ({
  onApplyFilters
}) => {
  const [filters, setFilters] = useState<FilterOptions>({
    severity: [],
    status: [],
    dataType: '',
    location: '',
    source: '',
    dateRange: {},
    assignee: '',
    changeMagnitude: [0, 100]
  });

  const severityOptions = [
    { label: "Critical", value: "Critical" },
    { label: "High", value: "High" },
    { label: "Medium", value: "Medium" },
    { label: "Low", value: "Low" }
  ];

  const statusOptions = [
    { label: "New", value: "New" },
    { label: "In Review", value: "In Review" },
    { label: "Needs More Data", value: "Needs More Data" },
    { label: "Validated", value: "Validated" },
    { label: "Rejected", value: "Rejected" }
  ];

  const dataTypeOptions = [
    { label: "Crime Rate", value: "Crime Rate" },
    { label: "Emergency Response Time", value: "Emergency Response Time" },
    { label: "Street Lighting", value: "Street Lighting" },
    { label: "Traffic Safety", value: "Traffic Safety" },
    { label: "Public Transit Safety", value: "Public Transit Safety" }
  ];

  const sourceOptions = [
    { label: "Police Department API", value: "Police Department API" },
    { label: "Emergency Services Database", value: "Emergency Services Database" },
    { label: "Public Works Department", value: "Public Works Department" },
    { label: "Transportation Department", value: "Transportation Department" },
    { label: "Transit Authority", value: "Transit Authority" }
  ];

  const userOptions = [
    { label: "John Smith", value: "John Smith" },
    { label: "Jane Doe", value: "Jane Doe" },
    { label: "Robert Johnson", value: "Robert Johnson" },
    { label: "Unassigned", value: "unassigned" }
  ];

  const handleSeverityChange = (value: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      severity: checked 
        ? [...prev.severity, value] 
        : prev.severity.filter(item => item !== value)
    }));
  };
  
  const handleStatusChange = (value: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      status: checked 
        ? [...prev.status, value] 
        : prev.status.filter(item => item !== value)
    }));
  };

  const handleChangeMagnitudeChange = (value: [number]) => {
    setFilters(prev => ({
      ...prev,
      changeMagnitude: [0, value[0]]
    }));
  };

  const handleReset = () => {
    setFilters({
      severity: [],
      status: [],
      dataType: '',
      location: '',
      source: '',
      dateRange: {},
      assignee: '',
      changeMagnitude: [0, 100]
    });
  };

  const handleApply = () => {
    onApplyFilters(filters);
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          Advanced Filters
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Filter Validation Items</SheetTitle>
          <SheetDescription>
            Apply filters to narrow down the validation queue
          </SheetDescription>
        </SheetHeader>
        
        <div className="py-6 space-y-6">
          <div>
            <h3 className="text-sm font-medium mb-3">Severity Level</h3>
            <div className="space-y-2">
              {severityOptions.map(option => (
                <div key={option.value} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`severity-${option.value}`} 
                    checked={filters.severity.includes(option.value)}
                    onCheckedChange={(checked) => 
                      handleSeverityChange(option.value, checked === true)
                    }
                  />
                  <Label htmlFor={`severity-${option.value}`}>{option.label}</Label>
                </div>
              ))}
            </div>
          </div>

          <Separator />
          
          <div>
            <h3 className="text-sm font-medium mb-3">Status</h3>
            <div className="space-y-2">
              {statusOptions.map(option => (
                <div key={option.value} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`status-${option.value}`} 
                    checked={filters.status.includes(option.value)}
                    onCheckedChange={(checked) => 
                      handleStatusChange(option.value, checked === true)
                    }
                  />
                  <Label htmlFor={`status-${option.value}`}>{option.label}</Label>
                </div>
              ))}
            </div>
          </div>

          <Separator />
          
          <div>
            <h3 className="text-sm font-medium mb-3">Data Type</h3>
            <Select 
              value={filters.dataType} 
              onValueChange={(value) => setFilters(prev => ({ ...prev, dataType: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select data type" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Data Types</SelectLabel>
                  {dataTypeOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <h3 className="text-sm font-medium mb-3">Source</h3>
            <Select 
              value={filters.source} 
              onValueChange={(value) => setFilters(prev => ({ ...prev, source: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select data source" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Sources</SelectLabel>
                  {sourceOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <h3 className="text-sm font-medium mb-3">Location</h3>
            <Input 
              placeholder="Enter city or location" 
              value={filters.location}
              onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
            />
          </div>

          <Separator />
          
          <div>
            <h3 className="text-sm font-medium mb-3">Detection Date Range</h3>
            <div className="grid gap-2">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {filters.dateRange.from ? (
                      filters.dateRange.to ? (
                        <>
                          {format(filters.dateRange.from, "PPP")} - {format(filters.dateRange.to, "PPP")}
                        </>
                      ) : (
                        format(filters.dateRange.from, "PPP")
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
                    defaultMonth={filters.dateRange.from}
                    selected={filters.dateRange}
                    onSelect={(range) => setFilters(prev => ({ ...prev, dateRange: range || {} }))}
                    numberOfMonths={2}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium mb-3">Assigned To</h3>
            <Select 
              value={filters.assignee} 
              onValueChange={(value) => setFilters(prev => ({ ...prev, assignee: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select assignee" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Users</SelectLabel>
                  {userOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <h3 className="text-sm font-medium mb-3">
              Change Magnitude (up to {filters.changeMagnitude[1]}%)
            </h3>
            <Slider
              defaultValue={[100]}
              max={100}
              step={5}
              value={[filters.changeMagnitude[1]]}
              onValueChange={handleChangeMagnitudeChange}
              className="py-4"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0%</span>
              <span>50%</span>
              <span>100%+</span>
            </div>
          </div>
        </div>
        
        <SheetFooter className="sm:justify-between gap-2 mt-2">
          <Button variant="outline" onClick={handleReset}>Reset All</Button>
          <SheetClose asChild>
            <Button onClick={handleApply}>Apply Filters</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
