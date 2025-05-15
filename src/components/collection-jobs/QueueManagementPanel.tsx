
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Pause } from "lucide-react";

export const QueueManagementPanel = () => {
  // Mock data for queued jobs
  const queuedJobs = [
    { id: 'JOB-1238', title: 'Social Media/Miami', time: '12:00', priority: 'high' as const },
    { id: 'JOB-1239', title: 'Emergency Calls/Boston', time: '13:30', priority: 'critical' as const },
    { id: 'JOB-1240', title: 'Weather Alerts/All Cities', time: '00:00', priority: 'medium' as const }
  ];

  const getPriorityColor = (priority: 'low' | 'medium' | 'high' | 'critical') => {
    switch (priority) {
      case 'low': return 'bg-slate-100 text-slate-800';
      case 'medium': return 'bg-blue-100 text-blue-800';
      case 'high': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
    }
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg">Queue Management</CardTitle>
          <Button variant="outline" size="sm">
            <Pause className="h-3.5 w-3.5 mr-1.5" />
            Pause Queue
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {queuedJobs.map((job) => (
            <div 
              key={job.id} 
              className="p-3 border rounded-md flex flex-col gap-1 cursor-move hover:bg-muted/50"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">{job.id}</span>
                <Badge className={getPriorityColor(job.priority)}>
                  {job.priority.charAt(0).toUpperCase() + job.priority.slice(1)}
                </Badge>
              </div>
              <div className="font-medium text-sm">{job.title}</div>
              <div className="text-xs text-muted-foreground flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {job.priority === 'critical' ? 'Processing next' : `Estimated start: ${job.time}`}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
