
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { toast } from "@/hooks/use-toast";

interface ValidationFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ValidationFilterDrawer: React.FC<ValidationFilterDrawerProps> = ({
  isOpen,
  onClose
}) => {
  const [severityFilter, setSeverityFilter] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [dataTypeFilter, setDataTypeFilter] = useState<string[]>([]);
  const [cityFilter, setCityFilter] = useState<string>('');
  const [sourceFilter, setSourceFilter] = useState<string[]>([]);
  const [assigneeFilter, setAssigneeFilter] = useState<string>('');
  const [changeMagnitude, setChangeMagnitude] = useState<[number, number]>([0, 100]);
  
  const handleSeverityChange = (severity: string) => {
    setSeverityFilter(current => 
      current.includes(severity)
        ? current.filter(s => s !== severity)
        : [...current, severity]
    );
  };
  
  const handleStatusChange = (status: string) => {
    setStatusFilter(current => 
      current.includes(status)
        ? current.filter(s => s !== status)
        : [...current, status]
    );
  };
  
  const handleDataTypeChange = (dataType: string) => {
    setDataTypeFilter(current => 
      current.includes(dataType)
        ? current.filter(dt => dt !== dataType)
        : [...current, dataType]
    );
  };
  
  const handleSourceChange = (source: string) => {
    setSourceFilter(current => 
      current.includes(source)
        ? current.filter(s => s !== source)
        : [...current, source]
    );
  };
  
  const handleReset = () => {
    setSeverityFilter([]);
    setStatusFilter([]);
    setDataTypeFilter([]);
    setCityFilter('');
    setSourceFilter([]);
    setAssigneeFilter('');
    setChangeMagnitude([0, 100]);
    
    toast({
      title: "Filters Reset",
      description: "All filters have been cleared"
    });
  };
  
  const handleApply = () => {
    toast({
      title: "Filters Applied",
      description: "The validation queue has been filtered"
    });
    onClose();
  };
  
  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Filter Validation Items</SheetTitle>
          <SheetDescription>
            Narrow down items by multiple criteria
          </SheetDescription>
        </SheetHeader>
        
        <Tabs defaultValue="basic" className="mt-4">
          <TabsList className="mb-4">
            <TabsTrigger value="basic">Basic</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
          </TabsList>
          
          <TabsContent value="basic" className="space-y-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium mb-2">Severity</h3>
                <div className="grid grid-cols-2 gap-2">
                  {['Critical', 'High', 'Medium', 'Low'].map(severity => (
                    <div key={severity} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`severity-${severity}`} 
                        checked={severityFilter.includes(severity)}
                        onCheckedChange={() => handleSeverityChange(severity)}
                      />
                      <Label htmlFor={`severity-${severity}`}>{severity}</Label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium mb-2">Status</h3>
                <div className="grid grid-cols-2 gap-2">
                  {['New', 'In Review', 'Needs More Data', 'Validated', 'Rejected'].map(status => (
                    <div key={status} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`status-${status}`} 
                        checked={statusFilter.includes(status)}
                        onCheckedChange={() => handleStatusChange(status)}
                      />
                      <Label htmlFor={`status-${status}`}>{status}</Label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium mb-2">Data Type</h3>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Crime Rate', 
                    'Emergency Response', 
                    'Street Lighting', 
                    'Traffic Safety',
                    'Public Transit'
                  ].map(dataType => (
                    <div key={dataType} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`dataType-${dataType}`} 
                        checked={dataTypeFilter.includes(dataType)}
                        onCheckedChange={() => handleDataTypeChange(dataType)}
                      />
                      <Label htmlFor={`dataType-${dataType}`}>{dataType}</Label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium mb-2">City/Location</h3>
                <Select value={cityFilter} onValueChange={setCityFilter}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Cities</SelectItem>
                    <SelectItem value="sf">San Francisco</SelectItem>
                    <SelectItem value="ny">New York</SelectItem>
                    <SelectItem value="chi">Chicago</SelectItem>
                    <SelectItem value="la">Los Angeles</SelectItem>
                    <SelectItem value="mia">Miami</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="advanced" className="space-y-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium mb-2">Data Source</h3>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    'Police Department API', 
                    'Emergency Services Database', 
                    'Public Works Department',
                    'Transportation Department',
                    'Transit Authority'
                  ].map(source => (
                    <div key={source} className="flex items-center space-x-2">
                      <Checkbox 
                        id={`source-${source}`} 
                        checked={sourceFilter.includes(source)}
                        onCheckedChange={() => handleSourceChange(source)}
                      />
                      <Label htmlFor={`source-${source}`}>{source}</Label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium mb-2">Assigned To</h3>
                <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select assignee" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Users</SelectItem>
                    <SelectItem value="unassigned">Unassigned</SelectItem>
                    <SelectItem value="me">Assigned to Me</SelectItem>
                    <SelectItem value="john">John Smith</SelectItem>
                    <SelectItem value="jane">Jane Doe</SelectItem>
                    <SelectItem value="robert">Robert Johnson</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <h3 className="text-sm font-medium mb-2">Issue Type</h3>
                <RadioGroup defaultValue="all">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="all" id="all-issues" />
                    <Label htmlFor="all-issues">All Issues</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="anomaly" id="anomaly" />
                    <Label htmlFor="anomaly">Anomaly</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="conflict" id="conflict" />
                    <Label htmlFor="conflict">Conflicting Data</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="missing" id="missing" />
                    <Label htmlFor="missing">Missing Data</Label>
                  </div>
                </RadioGroup>
              </div>
              
              <div>
                <div className="flex justify-between mb-2">
                  <h3 className="text-sm font-medium">Change Magnitude (%)</h3>
                  <span className="text-sm text-muted-foreground">
                    {changeMagnitude[0]}% - {changeMagnitude[1]}%
                  </span>
                </div>
                <Slider
                  value={changeMagnitude}
                  onValueChange={setChangeMagnitude}
                  min={0}
                  max={100}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between mt-1 text-xs text-muted-foreground">
                  <span>0%</span>
                  <span>25%</span>
                  <span>50%</span>
                  <span>75%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
        
        <SheetFooter className="mt-6">
          <div className="flex justify-between w-full">
            <Button variant="outline" onClick={handleReset}>Reset</Button>
            <Button onClick={handleApply}>Apply Filters</Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
