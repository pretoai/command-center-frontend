
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { X, Plus, AlertCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface JobDependenciesModalProps {
  jobId: string;
  isOpen: boolean;
  onClose: () => void;
}

export const JobDependenciesModal: React.FC<JobDependenciesModalProps> = ({
  jobId,
  isOpen,
  onClose
}) => {
  const [newDependencyId, setNewDependencyId] = useState('');

  // Mock data - in a real app, this would be fetched from an API
  const [upstreamDependencies, setUpstreamDependencies] = useState([
    { id: 'JOB-235', name: 'Data Source Refresh', status: 'Completed' },
    { id: 'JOB-241', name: 'Index Update', status: 'Completed' }
  ]);

  const [downstreamDependencies, setDownstreamDependencies] = useState([
    { id: 'JOB-287', name: 'Data Validation', status: 'Waiting' },
    { id: 'JOB-290', name: 'Safety Score Calculation', status: 'Waiting' }
  ]);

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "Completed": return <Badge className="bg-green-500">Completed</Badge>;
      case "Running": return <Badge className="bg-blue-500">Running</Badge>;
      case "Waiting": return <Badge className="bg-gray-400">Waiting</Badge>;
      case "Failed": return <Badge className="bg-red-500">Failed</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  const addDependency = () => {
    if (!newDependencyId.trim()) {
      toast({
        title: "Error",
        description: "Please enter a valid job ID",
        variant: "destructive"
      });
      return;
    }
    
    // In a real app, you'd validate this ID against existing jobs
    const mockNewDependency = { 
      id: newDependencyId, 
      name: `Mock Job ${newDependencyId.slice(-3)}`, 
      status: 'Pending' 
    };
    
    setUpstreamDependencies([...upstreamDependencies, mockNewDependency]);
    setNewDependencyId('');
    
    toast({
      title: "Dependency Added",
      description: `Job ${newDependencyId} has been added as a dependency`
    });
  };

  const removeDependency = (id: string) => {
    setUpstreamDependencies(upstreamDependencies.filter(dep => dep.id !== id));
    toast({
      title: "Dependency Removed",
      description: `Job ${id} has been removed from dependencies`
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Job Dependencies</DialogTitle>
          <DialogDescription>
            Manage upstream and downstream dependencies for job {jobId}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium mb-2">Upstream Dependencies</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Jobs that must complete before this one can start
            </p>
            
            <div className="flex gap-2 mb-4">
              <div className="flex-grow">
                <Input 
                  placeholder="Enter job ID (e.g., JOB-123)" 
                  value={newDependencyId}
                  onChange={(e) => setNewDependencyId(e.target.value)}
                />
              </div>
              <Button onClick={addDependency}>
                <Plus className="h-4 w-4 mr-2" />
                Add
              </Button>
            </div>
            
            <div className="border rounded-md overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Job ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {upstreamDependencies.length > 0 ? (
                    upstreamDependencies.map(dep => (
                      <TableRow key={dep.id}>
                        <TableCell className="font-mono">{dep.id}</TableCell>
                        <TableCell>{dep.name}</TableCell>
                        <TableCell>{getStatusBadge(dep.status)}</TableCell>
                        <TableCell>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => removeDependency(dep.id)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-4 text-muted-foreground">
                        No upstream dependencies
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">Downstream Dependencies</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Jobs that depend on this job's completion
            </p>
            
            <div className="border rounded-md overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Job ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {downstreamDependencies.length > 0 ? (
                    downstreamDependencies.map(dep => (
                      <TableRow key={dep.id}>
                        <TableCell className="font-mono">{dep.id}</TableCell>
                        <TableCell>{dep.name}</TableCell>
                        <TableCell>{getStatusBadge(dep.status)}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center py-4 text-muted-foreground">
                        No downstream dependencies
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            <div className="mt-4 p-3 bg-muted rounded-md flex items-start gap-3">
              <AlertCircle className="h-4 w-4 text-yellow-500 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium">Impact of Failure</p>
                <p className="text-muted-foreground mt-1">
                  If this job fails, 2 downstream jobs will be affected. Consider setting up
                  failure notifications for dependent job owners.
                </p>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={onClose}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
