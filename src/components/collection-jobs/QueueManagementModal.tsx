
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { ArrowUp, ArrowDown, GripVertical, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";

interface QueueManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface QueuedJob {
  id: string;
  name: string;
  priority: number;
  estimatedStart: string;
  estimatedDuration: string;
  resources: number;
}

export const QueueManagementModal: React.FC<QueueManagementModalProps> = ({
  isOpen,
  onClose
}) => {
  // Mock data - in a real app, this would be fetched from an API
  const [queuedJobs, setQueuedJobs] = useState<QueuedJob[]>([
    { id: 'JOB-254', name: 'SF Crime Data Daily Update', priority: 3, estimatedStart: '09:45', estimatedDuration: '45m', resources: 30 },
    { id: 'JOB-255', name: 'NY Emergency Services Update', priority: 2, estimatedStart: '10:30', estimatedDuration: '1h 15m', resources: 50 },
    { id: 'JOB-256', name: 'Chicago Street Lighting Scan', priority: 1, estimatedStart: '11:45', estimatedDuration: '30m', resources: 20 },
    { id: 'JOB-257', name: 'LA Traffic Safety Weekly', priority: 2, estimatedStart: '12:15', estimatedDuration: '1h', resources: 40 },
    { id: 'JOB-258', name: 'Seattle Public Transit Update', priority: 1, estimatedStart: '13:15', estimatedDuration: '40m', resources: 25 }
  ]);
  
  const [systemLoad, setSystemLoad] = useState([60]); // Current system load as percentage

  // Handle drag end event for reordering
  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    
    const items = Array.from(queuedJobs);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    
    // Update estimated start times (simplified logic for demo)
    let currentTime = new Date();
    currentTime.setHours(9, 45, 0); // Starting from 9:45 AM
    
    const updatedItems = items.map((item, index) => {
      const startTime = new Date(currentTime);
      const hours = startTime.getHours();
      const minutes = startTime.getMinutes();
      
      // Format the time
      const formattedTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
      
      // Add duration to current time for next job
      const durationMatch = item.estimatedDuration.match(/(\d+)h\s*(\d+)m|(\d+)m/);
      let durationMinutes = 0;
      
      if (durationMatch) {
        if (durationMatch[1] && durationMatch[2]) {
          durationMinutes = parseInt(durationMatch[1]) * 60 + parseInt(durationMatch[2]);
        } else if (durationMatch[3]) {
          durationMinutes = parseInt(durationMatch[3]);
        }
      }
      
      currentTime.setMinutes(currentTime.getMinutes() + durationMinutes);
      
      return {
        ...item,
        estimatedStart: formattedTime
      };
    });
    
    setQueuedJobs(updatedItems);
    
    toast({
      title: "Queue Reordered",
      description: "Job queue priority has been updated"
    });
  };

  // Change resource allocation for job
  const updateJobResources = (index: number, newValue: number) => {
    const updatedJobs = [...queuedJobs];
    updatedJobs[index].resources = newValue;
    setQueuedJobs(updatedJobs);
  };

  const getPriorityBadge = (priority: number) => {
    switch(priority) {
      case 3: return <Badge className="bg-red-500">Critical</Badge>;
      case 2: return <Badge className="bg-yellow-500">High</Badge>;
      case 1: return <Badge className="bg-blue-500">Medium</Badge>;
      case 0: return <Badge className="bg-gray-500">Low</Badge>;
      default: return <Badge>{priority}</Badge>;
    }
  };

  const handleApplyChanges = () => {
    toast({
      title: "Changes Applied",
      description: "Queue and resource changes have been saved"
    });
    onClose();
  };

  const getSystemLoadClass = () => {
    const load = systemLoad[0];
    if (load > 80) return "text-red-500";
    if (load > 60) return "text-yellow-500";
    return "text-green-500";
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Queue Management</DialogTitle>
          <DialogDescription>
            Manage job priority and resource allocation
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex justify-between items-center p-3 bg-muted rounded-md">
            <div className="flex items-center gap-2">
              <div className="text-sm font-medium">System Load:</div>
              <div className={`font-bold ${getSystemLoadClass()}`}>
                {systemLoad[0]}%
              </div>
            </div>
            <Slider
              value={systemLoad}
              onValueChange={setSystemLoad}
              max={100}
              step={1}
              className="w-64"
            />
            <div className="flex items-center gap-2">
              <div className="text-sm font-medium">Resource Cap:</div>
              <div className="font-bold">
                {systemLoad[0] > 80 ? "Limited" : "Available"}
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-2">Queue Order & Resources</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Drag jobs to reorder the queue. Adjust the resource sliders to allocate system resources.
            </p>
            
            <DragDropContext onDragEnd={handleDragEnd}>
              <Droppable droppableId="queuedJobs">
                {(provided) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className="border rounded-md overflow-hidden"
                  >
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[30px]"></TableHead>
                          <TableHead>Job</TableHead>
                          <TableHead>Priority</TableHead>
                          <TableHead>Est. Start</TableHead>
                          <TableHead>Duration</TableHead>
                          <TableHead className="w-[180px]">Resources</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {queuedJobs.map((job, index) => (
                          <Draggable key={job.id} draggableId={job.id} index={index}>
                            {(provided) => (
                              <TableRow 
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                              >
                                <TableCell className="w-[30px]">
                                  <div
                                    {...provided.dragHandleProps}
                                    className="cursor-grab"
                                  >
                                    <GripVertical className="h-4 w-4 text-muted-foreground" />
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="font-medium">{job.name}</div>
                                  <div className="text-xs text-muted-foreground font-mono">{job.id}</div>
                                </TableCell>
                                <TableCell>{getPriorityBadge(job.priority)}</TableCell>
                                <TableCell>{job.estimatedStart}</TableCell>
                                <TableCell>{job.estimatedDuration}</TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-2">
                                    <Slider
                                      value={[job.resources]}
                                      onValueChange={(val) => updateJobResources(index, val[0])}
                                      max={100}
                                      step={5}
                                      className="w-[100px]"
                                    />
                                    <span className="text-sm w-8">{job.resources}%</span>
                                  </div>
                                </TableCell>
                              </TableRow>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </Droppable>
            </DragDropContext>

            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" size="sm">
                <ArrowUp className="h-4 w-4 mr-1" />
                Move Up
              </Button>
              <Button variant="outline" size="sm">
                <ArrowDown className="h-4 w-4 mr-1" />
                Move Down
              </Button>
            </div>
          </div>

          <div className="p-3 bg-muted rounded-md flex gap-3">
            <AlertCircle className="h-5 w-5 text-blue-500 mt-0.5" />
            <div className="text-sm flex-1">
              <p className="font-medium">Scheduling Conflicts</p>
              <p className="text-muted-foreground mt-1">
                Adjusting job priority and resources may impact estimated completion times.
                Jobs with overlapping resource requirements may take longer to complete.
              </p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleApplyChanges}>Apply Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
