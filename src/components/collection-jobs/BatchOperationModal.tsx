
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarIcon, Clock, X } from "lucide-react";
import { format } from "date-fns";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface BatchOperationModalProps {
  selectedJobs: string[];
  isOpen: boolean;
  onClose: () => void;
}

export const BatchOperationModal: React.FC<BatchOperationModalProps> = ({
  selectedJobs = [], // Provide default empty array
  isOpen,
  onClose
}) => {
  const [operation, setOperation] = useState("cancel");
  const [priority, setPriority] = useState("medium");
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState("12:00");
  const [confirmDelete, setConfirmDelete] = useState(false);
  
  // In a real app, you'd fetch these job details from an API
  const jobDetails = selectedJobs.map(id => ({
    id,
    name: `Job for ${id.includes('SF') ? 'San Francisco' : id.includes('NY') ? 'New York' : 'Chicago'}`,
    type: id.includes('FULL') ? 'Full Update' : 'Partial Update',
    status: Math.random() > 0.7 ? 'Running' : Math.random() > 0.4 ? 'Queued' : 'Scheduled'
  }));
  
  const handleExecute = () => {
    // Validate based on operation
    if (operation === "delete" && !confirmDelete) {
      toast({
        title: "Confirmation Required",
        description: "Please confirm deletion by checking the confirmation box",
        variant: "destructive"
      });
      return;
    }
    
    // In a real app, you'd execute the actual operation against the API
    const operationMessages = {
      cancel: "cancelled",
      reschedule: "rescheduled",
      priority: "had priority updated to " + priority,
      delete: "deleted"
    };
    
    toast({
      title: "Batch Operation Complete",
      description: `${selectedJobs.length} jobs have been ${operationMessages[operation as keyof typeof operationMessages]}`
    });
    
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Batch Job Operation</DialogTitle>
          <DialogDescription>
            Perform operations on multiple jobs ({selectedJobs.length} selected)
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="cancel" onValueChange={setOperation} value={operation} className="w-full">
          <TabsList className="mb-4 grid grid-cols-4">
            <TabsTrigger value="cancel">Cancel</TabsTrigger>
            <TabsTrigger value="reschedule">Reschedule</TabsTrigger>
            <TabsTrigger value="priority">Priority</TabsTrigger>
            <TabsTrigger value="delete">Delete</TabsTrigger>
          </TabsList>
          
          <TabsContent value="cancel" className="space-y-4">
            <p className="text-sm text-muted-foreground">
              This will cancel all selected jobs. Queued jobs will be removed from the queue,
              and running jobs will be stopped.
            </p>
          </TabsContent>
          
          <TabsContent value="reschedule" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">New Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                      className="p-3 pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="time">New Time</Label>
                <div className="flex items-center">
                  <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="time" 
                    type="time" 
                    value={time} 
                    onChange={(e) => setTime(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="priority" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="priority">New Priority Level</Label>
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </TabsContent>
          
          <TabsContent value="delete" className="space-y-4">
            <p className="text-sm text-muted-foreground mb-4">
              This will permanently delete all selected jobs. This action cannot be undone.
            </p>
            <div className="flex items-start space-x-2">
              <Checkbox 
                id="confirm-delete" 
                checked={confirmDelete}
                onCheckedChange={(checked) => setConfirmDelete(!!checked)}
              />
              <div className="grid gap-1.5 leading-none">
                <label
                  htmlFor="confirm-delete"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  I understand this action cannot be undone
                </label>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="border rounded-md overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Job ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Current Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobDetails.slice(0, 5).map((job) => (
                <TableRow key={job.id}>
                  <TableCell className="font-mono">{job.id}</TableCell>
                  <TableCell>{job.name}</TableCell>
                  <TableCell>{job.type}</TableCell>
                  <TableCell>{job.status}</TableCell>
                </TableRow>
              ))}
              {jobDetails.length > 5 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-2 text-muted-foreground">
                    And {jobDetails.length - 5} more jobs...
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleExecute}>
            Execute {operation === "cancel" ? "Cancellation" : 
                    operation === "reschedule" ? "Reschedule" : 
                    operation === "priority" ? "Priority Change" : "Deletion"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
