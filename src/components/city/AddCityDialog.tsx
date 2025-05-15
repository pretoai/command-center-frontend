
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { toast } from "sonner";

interface AddCityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AddCityDialog = ({ open, onOpenChange }: AddCityDialogProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    region: '',
    priority: 'medium',
    status: 'inSetup',
    description: ''
  });
  
  const updateForm = (field: string, value: string) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };
  
  const nextStep = () => {
    if (step < 6) {
      setStep(step + 1);
    }
  };
  
  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };
  
  const handleCreate = () => {
    // In a real app, this would call an API to create the city
    toast.success("City created", {
      description: `${formData.name} has been created successfully and is now in setup mode.`
    });
    onOpenChange(false);
    setStep(1);
    setFormData({
      name: '',
      country: '',
      region: '',
      priority: 'medium',
      status: 'inSetup',
      description: ''
    });
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Add New City</DialogTitle>
          <DialogDescription>
            Create a new city in the safety data collection system.
          </DialogDescription>
        </DialogHeader>
        
        <div className="my-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium">
              Step {step} of 6: {
                step === 1 ? "Basic Information" :
                step === 2 ? "Geographic Configuration" :
                step === 3 ? "Data Sources" :
                step === 4 ? "Safety Metrics" :
                step === 5 ? "Collection Schedule" :
                "Review & Create"
              }
            </span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5, 6].map((s) => (
                <div 
                  key={s}
                  className={`h-2 w-8 rounded-full ${s === step ? 'bg-primary' : s < step ? 'bg-primary/60' : 'bg-muted'}`}
                />
              ))}
            </div>
          </div>
          
          <Separator />
          
          {step === 1 && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">City Name</label>
                <Input 
                  id="name" 
                  placeholder="Enter city name" 
                  value={formData.name}
                  onChange={(e) => updateForm('name', e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="country" className="text-sm font-medium">Country</label>
                  <Input 
                    id="country" 
                    placeholder="Enter country" 
                    value={formData.country}
                    onChange={(e) => updateForm('country', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="region" className="text-sm font-medium">Region</label>
                  <Input 
                    id="region" 
                    placeholder="Enter region" 
                    value={formData.region}
                    onChange={(e) => updateForm('region', e.target.value)}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="priority" className="text-sm font-medium">Priority Level</label>
                  <Select 
                    value={formData.priority}
                    onValueChange={(value) => updateForm('priority', value)}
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
                <div className="space-y-2">
                  <label htmlFor="status" className="text-sm font-medium">Initial Status</label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => updateForm('status', value)}
                  >
                    <SelectTrigger id="status">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inSetup">In Setup</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-medium">Description (Optional)</label>
                <Textarea 
                  id="description" 
                  placeholder="Enter a description of the city" 
                  rows={3}
                  value={formData.description}
                  onChange={(e) => updateForm('description', e.target.value)}
                />
              </div>
            </div>
          )}
          
          {step === 2 && (
            <div className="py-8 text-center">
              <h3 className="text-lg font-medium mb-2">Geographic Configuration</h3>
              <p className="text-muted-foreground mb-4">
                This step will allow you to configure geographic boundaries and coordinates for the city.
              </p>
              <div className="border rounded-md p-8 bg-slate-100">
                <p>Map interface for boundary selection will be implemented here.</p>
              </div>
            </div>
          )}
          
          {step === 3 && (
            <div className="py-8 text-center">
              <h3 className="text-lg font-medium mb-2">Data Sources</h3>
              <p className="text-muted-foreground mb-4">
                Select the data sources that will be used for this city.
              </p>
              <div className="border rounded-md p-8">
                <p>Data source selection interface will be implemented here.</p>
              </div>
            </div>
          )}
          
          {step === 4 && (
            <div className="py-8 text-center">
              <h3 className="text-lg font-medium mb-2">Safety Metrics</h3>
              <p className="text-muted-foreground mb-4">
                Configure which safety metrics will be collected for this city.
              </p>
              <div className="border rounded-md p-8">
                <p>Metric selection interface will be implemented here.</p>
              </div>
            </div>
          )}
          
          {step === 5 && (
            <div className="py-8 text-center">
              <h3 className="text-lg font-medium mb-2">Collection Schedule</h3>
              <p className="text-muted-foreground mb-4">
                Configure the schedule for data collection in this city.
              </p>
              <div className="border rounded-md p-8">
                <p>Collection schedule configuration interface will be implemented here.</p>
              </div>
            </div>
          )}
          
          {step === 6 && (
            <div className="py-4 space-y-4">
              <h3 className="text-lg font-medium">Review & Create</h3>
              <p className="text-muted-foreground">
                Review the city configuration and create the new city.
              </p>
              
              <div className="border rounded-md p-4 space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <div className="text-sm text-muted-foreground">City Name</div>
                    <div className="font-medium">{formData.name || "Not specified"}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Location</div>
                    <div className="font-medium">{formData.country}, {formData.region}</div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <div className="text-sm text-muted-foreground">Priority</div>
                    <div className="font-medium capitalize">{formData.priority}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Status</div>
                    <div className="font-medium capitalize">{formData.status === 'inSetup' ? 'In Setup' : formData.status}</div>
                  </div>
                </div>
                
                <Separator />
                
                <div>
                  <div className="text-sm text-muted-foreground">Description</div>
                  <div className="font-medium">{formData.description || "No description provided"}</div>
                </div>
              </div>
              
              <div className="bg-muted/30 p-4 rounded-md">
                <div className="text-sm">
                  <span className="font-medium">Note:</span> Creating this city will set up the initial configuration.
                  You can modify all settings later from the city management interface.
                </div>
              </div>
            </div>
          )}
        </div>
        
        <DialogFooter>
          <div className="flex items-center justify-between w-full">
            <Button 
              variant="outline" 
              onClick={step === 1 ? () => onOpenChange(false) : prevStep}
            >
              {step === 1 ? 'Cancel' : 'Previous'}
            </Button>
            <Button 
              onClick={step === 6 ? handleCreate : nextStep}
            >
              {step === 6 ? 'Create City' : 'Next'}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
