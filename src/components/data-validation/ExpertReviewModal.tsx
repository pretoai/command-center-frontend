
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { AlertCircle, Calendar as CalendarIcon, PaperclipIcon, UploadIcon, XIcon } from "lucide-react";
import { format } from "date-fns";
import { toast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

interface ExpertReviewModalProps {
  itemId: string;
  dataType: string;
  isOpen: boolean;
  onClose: () => void;
}

export const ExpertReviewModal: React.FC<ExpertReviewModalProps> = ({
  itemId,
  dataType,
  isOpen,
  onClose
}) => {
  const [requestType, setRequestType] = useState('anomaly');
  const [urgency, setUrgency] = useState('medium');
  const [expertiseNeeded, setExpertiseNeeded] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState<Date | undefined>(new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)); // Default to 2 days from now
  const [files, setFiles] = useState<File[]>([]);
  const [relatedItems, setRelatedItems] = useState<string[]>([]);
  const [relatedItemInput, setRelatedItemInput] = useState('');
  
  const expertiseOptions = [
    { value: 'data-science', label: 'Data Science' },
    { value: 'domain-expert', label: 'Domain Expert' },
    { value: 'system-analyst', label: 'System Analyst' },
    { value: 'security', label: 'Security Expert' },
    { value: 'source-expert', label: 'Source API Expert' }
  ];
  
  const handleSubmit = () => {
    if (!expertiseNeeded) {
      toast({
        title: "Required Field Missing",
        description: "Please select the type of expertise needed",
        variant: "destructive"
      });
      return;
    }
    
    if (!description.trim()) {
      toast({
        title: "Required Field Missing",
        description: "Please provide a detailed description of the issue",
        variant: "destructive"
      });
      return;
    }
    
    // In a real app, this would send the request to the backend
    toast({
      title: "Expert Review Requested",
      description: `Request for ${expertiseOptions.find(o => o.value === expertiseNeeded)?.label} has been submitted`
    });
    
    onClose();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prevFiles => [...prevFiles, ...newFiles]);
    }
  };

  const handleRemoveFile = (indexToRemove: number) => {
    setFiles(prevFiles => prevFiles.filter((_, index) => index !== indexToRemove));
  };

  const addRelatedItem = () => {
    if (relatedItemInput && !relatedItems.includes(relatedItemInput)) {
      setRelatedItems(prev => [...prev, relatedItemInput]);
      setRelatedItemInput('');
    }
  };

  const removeRelatedItem = (item: string) => {
    setRelatedItems(prev => prev.filter(i => i !== item));
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Request Expert Review</DialogTitle>
          <DialogDescription>
            Submit this item for review by a subject matter expert
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-muted-foreground">Item ID</Label>
              <div className="font-medium">{itemId}</div>
            </div>
            <div>
              <Label className="text-muted-foreground">Data Type</Label>
              <div className="font-medium">{dataType}</div>
            </div>
          </div>
          
          <div>
            <Label htmlFor="request-type">Request Type</Label>
            <Select value={requestType} onValueChange={setRequestType}>
              <SelectTrigger id="request-type" className="mt-1">
                <SelectValue placeholder="Select request type" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="anomaly">Anomaly Investigation</SelectItem>
                  <SelectItem value="conflict">Data Conflict Resolution</SelectItem>
                  <SelectItem value="validation">Validation Methodology</SelectItem>
                  <SelectItem value="source">Source Reliability Assessment</SelectItem>
                  <SelectItem value="other">Other Issue</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label>Urgency Level</Label>
            <RadioGroup 
              value={urgency} 
              onValueChange={setUrgency}
              className="grid grid-cols-3 gap-4 mt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="low" id="urgency-low" />
                <Label htmlFor="urgency-low">Low</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="medium" id="urgency-medium" />
                <Label htmlFor="urgency-medium">Medium</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="high" id="urgency-high" />
                <Label htmlFor="urgency-high">High</Label>
              </div>
            </RadioGroup>
          </div>
          
          <div>
            <Label htmlFor="expertise">Expertise Needed</Label>
            <Select value={expertiseNeeded} onValueChange={setExpertiseNeeded}>
              <SelectTrigger id="expertise" className="mt-1">
                <SelectValue placeholder="Select required expertise" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {expertiseOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="description">Detailed Description</Label>
            <Textarea 
              id="description" 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue in detail, including any specific questions or concerns..."
              className="mt-1 h-32"
            />
          </div>

          <div>
            <Label>Related Items</Label>
            <div className="flex mt-1 mb-2">
              <Input 
                value={relatedItemInput}
                onChange={(e) => setRelatedItemInput(e.target.value)}
                placeholder="Enter item ID (e.g., VAL-1002)"
                className="flex-1"
              />
              <Button onClick={addRelatedItem} type="button" className="ml-2">Add</Button>
            </div>
            {relatedItems.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {relatedItems.map(item => (
                  <Badge key={item} className="flex items-center gap-1 px-2 py-1">
                    {item}
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-4 w-4 p-0 ml-1" 
                      onClick={() => removeRelatedItem(item)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div>
            <Label htmlFor="attachments">Attachments</Label>
            <div className="mt-1 space-y-2">
              <div className="flex items-center">
                <Input
                  id="attachments"
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <Label 
                  htmlFor="attachments" 
                  className="flex items-center justify-center w-full p-2 border border-dashed rounded-md cursor-pointer hover:bg-muted/50 transition-colors"
                >
                  <div className="flex flex-col items-center">
                    <UploadIcon className="h-5 w-5 mb-1 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Click to upload relevant files</span>
                  </div>
                </Label>
              </div>
              
              {files.length > 0 && (
                <div className="space-y-2">
                  {files.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-2 border rounded-md">
                      <div className="flex items-center">
                        <PaperclipIcon className="h-4 w-4 mr-2 text-muted-foreground" />
                        <span className="text-sm truncate max-w-xs">{file.name}</span>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className="h-6 w-6 p-0"
                        onClick={() => handleRemoveFile(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          <div>
            <Label htmlFor="deadline">Response Needed By</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal mt-1"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : "Select a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                  disabled={(date) => date < new Date()}
                />
              </PopoverContent>
            </Popover>
          </div>
          
          <div className="p-3 bg-muted rounded-md flex gap-2">
            <AlertCircle className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium">Expert Review Information</p>
              <p className="text-muted-foreground mt-1">
                Expert reviews are typically completed within 1-3 business days depending on urgency.
                You will receive a notification when the review is complete.
              </p>
            </div>
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Submit Request</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
