
import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Clock, 
  Play,
  Copy,
  Edit,
  CircleX,
  MoreHorizontal 
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type JobStatus = 'scheduled' | 'queued' | 'running' | 'completed' | 'failed';
type JobScheduleType = 'one-time' | 'recurring';
type JobPriority = 'low' | 'medium' | 'high' | 'critical';

interface Job {
  id: string;
  status: JobStatus;
  type: string;
  schedule: JobScheduleType;
  createdAt: string;
  startTime: string;
  duration: string;
  priority: JobPriority;
  createdBy: string;
}

// Mock data for jobs
const mockJobs: Job[] = [
  {
    id: 'JOB-1234',
    status: 'running',
    type: 'Crime Data/Chicago',
    schedule: 'recurring',
    createdAt: '2025-05-15 08:30',
    startTime: '2025-05-15 09:00',
    duration: '45m (est.)',
    priority: 'high',
    createdBy: 'System',
  },
  {
    id: 'JOB-1235',
    status: 'scheduled',
    type: 'Weather Alerts/All Cities',
    schedule: 'recurring',
    createdAt: '2025-05-15 10:15',
    startTime: '2025-05-16 00:00',
    duration: '30m (est.)',
    priority: 'medium',
    createdBy: 'admin@preto.ai',
  },
  {
    id: 'JOB-1236',
    status: 'completed',
    type: 'Emergency Calls/New York',
    schedule: 'one-time',
    createdAt: '2025-05-14 15:45',
    startTime: '2025-05-14 16:00',
    duration: '27m',
    priority: 'medium',
    createdBy: 'System',
  },
  {
    id: 'JOB-1237',
    status: 'failed',
    type: 'Traffic Incidents/Los Angeles',
    schedule: 'recurring',
    createdAt: '2025-05-14 23:00',
    startTime: '2025-05-15 00:00',
    duration: '10m',
    priority: 'low',
    createdBy: 'System',
  },
  {
    id: 'JOB-1238',
    status: 'queued',
    type: 'Social Media/Miami',
    schedule: 'one-time',
    createdAt: '2025-05-15 11:30',
    startTime: '2025-05-15 12:00',
    duration: '60m (est.)',
    priority: 'high',
    createdBy: 'admin@preto.ai',
  },
];

interface JobsListProps {
  searchQuery: string;
}

export const JobsList: React.FC<JobsListProps> = ({ searchQuery }) => {
  const [jobs] = useState<Job[]>(mockJobs);
  
  const filteredJobs = jobs.filter(job => 
    job.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.createdBy.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const getStatusBadgeVariant = (status: JobStatus) => {
    switch (status) {
      case 'scheduled': return { variant: 'outline', label: 'Scheduled' };
      case 'queued': return { variant: 'secondary', label: 'Queued' };
      case 'running': return { variant: 'default', label: 'Running' };
      case 'completed': return { variant: 'default', label: 'Completed' };
      case 'failed': return { variant: 'destructive', label: 'Failed' };
    }
  };
  
  const getPriorityBadgeVariant = (priority: JobPriority) => {
    switch (priority) {
      case 'low': return 'bg-slate-200 text-slate-800';
      case 'medium': return 'bg-blue-100 text-blue-800';
      case 'high': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
    }
  };

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Status</TableHead>
            <TableHead>Job ID</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Schedule</TableHead>
            <TableHead>Start Time</TableHead>
            <TableHead>Duration</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Created By</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredJobs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={9} className="text-center py-10">
                No jobs found matching your search criteria.
              </TableCell>
            </TableRow>
          ) : (
            filteredJobs.map((job) => {
              const statusBadge = getStatusBadgeVariant(job.status);
              
              return (
                <TableRow key={job.id}>
                  <TableCell>
                    <Badge variant={statusBadge.variant as any}>
                      {statusBadge.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{job.id}</TableCell>
                  <TableCell>{job.type}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      {job.schedule === 'recurring' && <Clock className="h-3 w-3 mr-1" />}
                      {job.schedule === 'recurring' ? 'Recurring' : 'One-time'}
                    </div>
                  </TableCell>
                  <TableCell>{job.startTime}</TableCell>
                  <TableCell>{job.duration}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityBadgeVariant(job.priority)}`}>
                      {job.priority.charAt(0).toUpperCase() + job.priority.slice(1)}
                    </span>
                  </TableCell>
                  <TableCell>{job.createdBy}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end space-x-1">
                      <Button variant="ghost" size="icon">
                        <Play className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Copy className="h-4 w-4" />
                      </Button>
                      {(job.status === 'scheduled' || job.status === 'queued' || job.status === 'running') && (
                        <Button variant="ghost" size="icon">
                          <CircleX className="h-4 w-4" />
                        </Button>
                      )}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Logs</DropdownMenuItem>
                          <DropdownMenuItem>Export Details</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </Card>
  );
};
