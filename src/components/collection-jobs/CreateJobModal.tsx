
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarIcon, ChevronDown, Clock } from "lucide-react";
import { format } from "date-fns";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Switch } from "@/components/ui/switch";

interface CreateJobModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CreateJobModal: React.FC<CreateJobModalProps> = ({
  open,
  onOpenChange
}) => {
  const [step, setStep] = useState(1);
  const [jobType, setJobType] = useState<string>('');
  const [scheduledDate, setScheduledDate] = useState<Date>();
  const [executionType, setExecutionType] = useState('immediate');
  const [recurringType, setRecurringType] = useState('daily');
  
  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };
  
  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };
  
  const handleSubmit = () => {
    // Submit job creation logic would go here
    onOpenChange(false);
    setStep(1);
  };
  
  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Job Type</Label>
              <RadioGroup 
                value={jobType} 
                onValueChange={setJobType}
                className="grid grid-cols-1 md:grid-cols-2 gap-2"
              >
                <div className="flex items-center space-x-2 rounded-md border p-3">
                  <RadioGroupItem value="single-source" id="single-source" />
                  <Label htmlFor="single-source" className="flex-1 cursor-pointer">
                    Single Source Collection
                  </Label>
                </div>
                <div className="flex items-center space-x-2 rounded-md border p-3">
                  <RadioGroupItem value="multiple-source" id="multiple-source" />
                  <Label htmlFor="multiple-source" className="flex-1 cursor-pointer">
                    Multiple Source Collection
                  </Label>
                </div>
                <div className="flex items-center space-x-2 rounded-md border p-3">
                  <RadioGroupItem value="city-update" id="city-update" />
                  <Label htmlFor="city-update" className="flex-1 cursor-pointer">
                    Full City Update
                  </Label>
                </div>
                <div className="flex items-center space-x-2 rounded-md border p-3">
                  <RadioGroupItem value="metric-update" id="metric-update" />
                  <Label htmlFor="metric-update" className="flex-1 cursor-pointer">
                    Full Metric Update
                  </Label>
                </div>
                <div className="md:col-span-2 flex items-center space-x-2 rounded-md border p-3">
                  <RadioGroupItem value="custom" id="custom" />
                  <Label htmlFor="custom" className="flex-1 cursor-pointer">
                    Custom Job
                  </Label>
                </div>
              </RadioGroup>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="job-name">Job Name</Label>
              <Input id="job-name" placeholder="Enter job name" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea 
                id="description" 
                placeholder="Enter job description"
                className="resize-none"
                rows={3}
              />
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>City Selection</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select cities" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  <SelectItem value="new-york">New York</SelectItem>
                  <SelectItem value="los-angeles">Los Angeles</SelectItem>
                  <SelectItem value="chicago">Chicago</SelectItem>
                  <SelectItem value="miami">Miami</SelectItem>
                  <SelectItem value="dallas">Dallas</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Safety Metrics</Label>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="metric-crime" />
                  <Label htmlFor="metric-crime">Crime</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="metric-emergencies" />
                  <Label htmlFor="metric-emergencies">Emergencies</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="metric-traffic" />
                  <Label htmlFor="metric-traffic">Traffic</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="metric-weather" />
                  <Label htmlFor="metric-weather">Weather</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="metric-infrastructure" />
                  <Label htmlFor="metric-infrastructure">Infrastructure</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="metric-events" />
                  <Label htmlFor="metric-events">Events</Label>
                </div>
              </div>
            </div>
            
            {(jobType === 'single-source' || jobType === 'multiple-source') && (
              <div className="space-y-2">
                <Label>Data Sources</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select sources" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sources</SelectItem>
                    <SelectItem value="api-crime">Crime Data API</SelectItem>
                    <SelectItem value="weather-api">Weather Alerts</SelectItem>
                    <SelectItem value="traffic-feed">Traffic Feed</SelectItem>
                    <SelectItem value="social-listening">Social Listening</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        );
        
      case 3:
        return (
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Execution Type</Label>
              <RadioGroup 
                value={executionType} 
                onValueChange={setExecutionType}
                className="grid grid-cols-1 gap-2"
              >
                <div className="flex items-center space-x-2 rounded-md border p-3">
                  <RadioGroupItem value="immediate" id="immediate" />
                  <Label htmlFor="immediate" className="flex-1 cursor-pointer">
                    Run Immediately
                  </Label>
                </div>
                <div className="flex items-center space-x-2 rounded-md border p-3">
                  <RadioGroupItem value="scheduled" id="scheduled" />
                  <Label htmlFor="scheduled" className="flex-1 cursor-pointer">
                    Schedule for Later
                  </Label>
                </div>
              </RadioGroup>
            </div>
            
            {executionType === 'scheduled' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {scheduledDate ? format(scheduledDate, "PPP") : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={scheduledDate}
                          onSelect={setScheduledDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Time</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal"
                        >
                          <Clock className="mr-2 h-4 w-4" />
                          Select time
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-64" align="start">
                        <div className="grid gap-2">
                          <div className="grid grid-cols-2 gap-2">
                            <Select defaultValue="09">
                              <SelectTrigger>
                                <SelectValue placeholder="Hour" />
                              </SelectTrigger>
                              <SelectContent>
                                {Array.from({ length: 24 }).map((_, i) => (
                                  <SelectItem key={i} value={i.toString().padStart(2, '0')}>
                                    {i.toString().padStart(2, '0')}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <Select defaultValue="00">
                              <SelectTrigger>
                                <SelectValue placeholder="Minute" />
                              </SelectTrigger>
                              <SelectContent>
                                {Array.from({ length: 12 }).map((_, i) => (
                                  <SelectItem 
                                    key={i} 
                                    value={(i * 5).toString().padStart(2, '0')}
                                  >
                                    {(i * 5).toString().padStart(2, '0')}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="recurring">Recurring Job</Label>
                    <Switch id="recurring" />
                  </div>
                  
                  <div className="border rounded-md p-3 space-y-3">
                    <div className="space-y-2">
                      <Label>Frequency</Label>
                      <Select value={recurringType} onValueChange={setRecurringType}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hourly">Hourly</SelectItem>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    {recurringType === 'weekly' && (
                      <div className="space-y-2">
                        <Label>Days of Week</Label>
                        <div className="grid grid-cols-7 gap-2">
                          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                            <div 
                              key={i} 
                              className="h-8 w-8 rounded-full flex items-center justify-center border border-input cursor-pointer hover:bg-accent"
                            >
                              {day}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="space-y-2">
                      <Label>End After</Label>
                      <Select defaultValue="never">
                        <SelectTrigger>
                          <SelectValue placeholder="End after" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="never">Never</SelectItem>
                          <SelectItem value="occurrences">Occurrences</SelectItem>
                          <SelectItem value="date">Specific Date</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
        
      case 4:
        return (
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Priority Level</Label>
                <Select defaultValue="medium">
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Timeout (minutes)</Label>
                <Select defaultValue="60">
                  <SelectTrigger>
                    <SelectValue placeholder="Select timeout" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">1 hour</SelectItem>
                    <SelectItem value="120">2 hours</SelectItem>
                    <SelectItem value="240">4 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Retry Settings</Label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Select defaultValue="3">
                    <SelectTrigger>
                      <SelectValue placeholder="Retry attempts" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">No retries</SelectItem>
                      <SelectItem value="1">1 attempt</SelectItem>
                      <SelectItem value="3">3 attempts</SelectItem>
                      <SelectItem value="5">5 attempts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Select defaultValue="60">
                    <SelectTrigger>
                      <SelectValue placeholder="Retry delay" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 seconds</SelectItem>
                      <SelectItem value="60">1 minute</SelectItem>
                      <SelectItem value="300">5 minutes</SelectItem>
                      <SelectItem value="600">10 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Notifications</Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="notify-success" />
                  <Label htmlFor="notify-success">Notify on success</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="notify-failure" defaultChecked />
                  <Label htmlFor="notify-failure">Notify on failure</Label>
                </div>
              </div>
            </div>
            
            <Accordion type="single" collapsible>
              <AccordionItem value="advanced">
                <AccordionTrigger>Advanced Options</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Custom Parameters (JSON)</Label>
                      <Textarea
                        placeholder='{ "key": "value" }'
                        className="font-mono text-sm"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="validate-data" defaultChecked />
                        <Label htmlFor="validate-data">Validate collected data</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="cache-results" />
                        <Label htmlFor="cache-results">Cache results</Label>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            {step === 1 && "Create Collection Job"}
            {step === 2 && "Select Scope"}
            {step === 3 && "Schedule"}
            {step === 4 && "Settings & Notifications"}
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex mb-4">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex-1 flex items-center">
              <div 
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                  s === step 
                    ? 'bg-primary text-primary-foreground' 
                    : s < step
                    ? 'bg-primary/20'
                    : 'bg-muted'
                }`}
              >
                {s}
              </div>
              {s < 4 && (
                <div 
                  className={`flex-1 h-1 ${
                    s < step ? 'bg-primary/30' : 'bg-muted'
                  }`}
                ></div>
              )}
            </div>
          ))}
        </div>
        
        {renderStepContent()}
        
        <DialogFooter>
          {step > 1 && (
            <Button variant="outline" onClick={handleBack}>
              Back
            </Button>
          )}
          <Button onClick={step === 4 ? handleSubmit : handleNext}>
            {step === 4 ? 'Create Job' : 'Next'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
