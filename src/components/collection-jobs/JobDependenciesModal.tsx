
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowRight, Plus, X, AlertTriangle } from "lucide-react";

interface JobDependenciesModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobId: string;
}

interface Dependency {
  id: string;
  name: string;
  status: 'completed' | 'running' | 'failed' | 'scheduled';
  type: 'blocks' | 'required' | 'optional';
}

export const JobDependenciesModal: React.FC<JobDependenciesModalProps> = ({
  isOpen,
  onClose,
  jobId
}) => {
  const [dependencies, setDependencies] = useState<Dependency[]>([
    {
      id: 'JOB-1001',
      name: 'Weather Data Collection - Chicago',
      status: 'completed',
      type: 'required'
    },
    {
      id: 'JOB-1002', 
      name: 'Traffic Data Collection - Chicago',
      status: 'running',
      type: 'optional'
    }
  ]);

  const [availableJobs] = useState([
    { id: 'JOB-1003', name: 'Emergency Services Data - Chicago' },
    { id: 'JOB-1004', name: 'Social Media Analysis - Chicago' },
    { id: 'JOB-1005', name: 'Public Transit Data - Chicago' }
  ]);

  const [selectedJob, setSelectedJob] = useState<string>('');
  const [dependencyType, setDependencyType] = useState<'blocks' | 'required' | 'optional'>('required');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'running': return 'bg-blue-500';
      case 'failed': return 'bg-red-500';
      case 'scheduled': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'blocks': return 'bg-red-100 text-red-800';
      case 'required': return 'bg-orange-100 text-orange-800';
      case 'optional': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const addDependency = () => {
    if (!selectedJob) return;
    
    const job = availableJobs.find(j => j.id === selectedJob);
    if (!job) return;

    const newDependency: Dependency = {
      id: job.id,
      name: job.name,
      status: 'scheduled',
      type: dependencyType
    };

    setDependencies([...dependencies, newDependency]);
    setSelectedJob('');
  };

  const removeDependency = (id: string) => {
    setDependencies(dependencies.filter(dep => dep.id !== id));
  };

  const updateDependencyType = (id: string, type: 'blocks' | 'required' | 'optional') => {
    setDependencies(dependencies.map(dep => 
      dep.id === id ? { ...dep, type } : dep
    ));
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Job Dependencies - {jobId}</DialogTitle>
          <DialogDescription>
            Configure job dependencies to control execution order and requirements
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Add New Dependency</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3">
                <Select value={selectedJob} onValueChange={setSelectedJob}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select a job..." />
                  </SelectTrigger>
                  <SelectContent>
                    {availableJobs
                      .filter(job => !dependencies.find(dep => dep.id === job.id))
                      .map(job => (
                        <SelectItem key={job.id} value={job.id}>
                          {job.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>

                <Select value={dependencyType} onValueChange={(value: any) => setDependencyType(value)}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="required">Required</SelectItem>
                    <SelectItem value="optional">Optional</SelectItem>
                    <SelectItem value="blocks">Blocks</SelectItem>
                  </SelectContent>
                </Select>

                <Button onClick={addDependency} disabled={!selectedJob}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Current Dependencies</CardTitle>
            </CardHeader>
            <CardContent>
              {dependencies.length === 0 ? (
                <div className="text-center py-6 text-muted-foreground">
                  No dependencies configured
                </div>
              ) : (
                <div className="space-y-3">
                  {dependencies.map((dep) => (
                    <div key={dep.id} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{dep.name}</span>
                          <Badge className={getStatusColor(dep.status)}>
                            {dep.status}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">{dep.id}</div>
                      </div>

                      <ArrowRight className="h-4 w-4 text-muted-foreground" />

                      <Select 
                        value={dep.type} 
                        onValueChange={(value: any) => updateDependencyType(dep.id, value)}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="required">Required</SelectItem>
                          <SelectItem value="optional">Optional</SelectItem>
                          <SelectItem value="blocks">Blocks</SelectItem>
                        </SelectContent>
                      </Select>

                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => removeDependency(dep.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-orange-500" />
                Dependency Types Explained
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div><strong>Required:</strong> Job will not start until dependency completes successfully</div>
              <div><strong>Optional:</strong> Job will wait for dependency if it's running, but can start if dependency fails</div>
              <div><strong>Blocks:</strong> This job must complete before the dependency can start</div>
            </CardContent>
          </Card>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={onClose}>Save Dependencies</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
