
import React from 'react';
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { 
  Play, 
  Copy, 
  Edit, 
  CircleX,
  Clock, 
  Calendar
} from "lucide-react";

interface JobCardProps {
  id: string;
  title: string;
  icon?: React.ReactNode;
  date: string;
  progress?: number;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

const JobCard: React.FC<JobCardProps> = ({ id, title, icon, date, progress, priority }) => {
  const getPriorityColor = () => {
    switch (priority) {
      case 'low': return 'border-l-slate-400';
      case 'medium': return 'border-l-blue-400';
      case 'high': return 'border-l-yellow-500';
      case 'critical': return 'border-l-red-500';
    }
  };
  
  return (
    <Card className={`mb-3 p-3 border-l-4 ${getPriorityColor()}`}>
      <div className="flex justify-between items-start mb-2">
        <div className="text-xs text-muted-foreground">{id}</div>
        <div className="text-xs font-medium capitalize bg-muted py-0.5 px-2 rounded">
          {priority}
        </div>
      </div>
      
      <h3 className="font-medium text-sm mb-2">{title}</h3>
      
      <div className="flex items-center text-xs text-muted-foreground mb-2">
        <Calendar className="h-3 w-3 mr-1" />
        {date}
      </div>
      
      {progress !== undefined && (
        <div className="mb-2">
          <div className="flex justify-between text-xs mb-1">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="h-1" />
        </div>
      )}
      
      <div className="flex justify-end space-x-1 mt-2">
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <Play className="h-3 w-3" />
        </Button>
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <Edit className="h-3 w-3" />
        </Button>
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <Copy className="h-3 w-3" />
        </Button>
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <CircleX className="h-3 w-3" />
        </Button>
      </div>
    </Card>
  );
};

export const JobsBoard = () => {
  // Mock data for each column
  const scheduledJobs = [
    { id: 'JOB-1240', title: 'Weather Alerts/All Cities', date: '2025-05-16 00:00', priority: 'medium' as const },
    { id: 'JOB-1241', title: 'Crime Data/Seattle', date: '2025-05-16 06:00', priority: 'low' as const }
  ];
  
  const queuedJobs = [
    { id: 'JOB-1238', title: 'Social Media/Miami', date: '2025-05-15 12:00', priority: 'high' as const },
    { id: 'JOB-1239', title: 'Emergency Calls/Boston', date: '2025-05-15 13:30', priority: 'critical' as const }
  ];
  
  const runningJobs = [
    { id: 'JOB-1234', title: 'Crime Data/Chicago', date: '2025-05-15 09:00', progress: 65, priority: 'high' as const },
    { id: 'JOB-1242', title: 'Traffic Incidents/Dallas', date: '2025-05-15 11:15', progress: 23, priority: 'medium' as const }
  ];
  
  const completedJobs = [
    { id: 'JOB-1236', title: 'Emergency Calls/New York', date: '2025-05-14 16:00', priority: 'medium' as const },
    { id: 'JOB-1243', title: 'Public Perception/Atlanta', date: '2025-05-15 10:00', priority: 'low' as const }
  ];
  
  const failedJobs = [
    { id: 'JOB-1237', title: 'Traffic Incidents/Los Angeles', date: '2025-05-15 00:00', priority: 'low' as const }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      <div>
        <div className="flex items-center mb-3">
          <div className="bg-slate-200 w-3 h-3 rounded-full mr-2"></div>
          <h3 className="font-medium">Scheduled</h3>
          <Badge variant="outline" className="ml-2">{scheduledJobs.length}</Badge>
        </div>
        {scheduledJobs.map((job) => (
          <JobCard 
            key={job.id} 
            id={job.id} 
            title={job.title} 
            date={job.date} 
            priority={job.priority} 
          />
        ))}
      </div>
      
      <div>
        <div className="flex items-center mb-3">
          <div className="bg-blue-400 w-3 h-3 rounded-full mr-2"></div>
          <h3 className="font-medium">Queued</h3>
          <Badge variant="outline" className="ml-2">{queuedJobs.length}</Badge>
        </div>
        {queuedJobs.map((job) => (
          <JobCard 
            key={job.id} 
            id={job.id} 
            title={job.title} 
            date={job.date} 
            priority={job.priority} 
          />
        ))}
      </div>
      
      <div>
        <div className="flex items-center mb-3">
          <div className="bg-green-500 w-3 h-3 rounded-full mr-2"></div>
          <h3 className="font-medium">Running</h3>
          <Badge variant="outline" className="ml-2">{runningJobs.length}</Badge>
        </div>
        {runningJobs.map((job) => (
          <JobCard 
            key={job.id} 
            id={job.id} 
            title={job.title} 
            date={job.date}
            progress={job.progress}
            priority={job.priority} 
          />
        ))}
      </div>
      
      <div>
        <div className="flex items-center mb-3">
          <div className="bg-purple-500 w-3 h-3 rounded-full mr-2"></div>
          <h3 className="font-medium">Completed</h3>
          <Badge variant="outline" className="ml-2">{completedJobs.length}</Badge>
        </div>
        {completedJobs.map((job) => (
          <JobCard 
            key={job.id} 
            id={job.id} 
            title={job.title} 
            date={job.date} 
            priority={job.priority} 
          />
        ))}
      </div>
      
      <div>
        <div className="flex items-center mb-3">
          <div className="bg-red-500 w-3 h-3 rounded-full mr-2"></div>
          <h3 className="font-medium">Failed</h3>
          <Badge variant="outline" className="ml-2">{failedJobs.length}</Badge>
        </div>
        {failedJobs.map((job) => (
          <JobCard 
            key={job.id} 
            id={job.id} 
            title={job.title} 
            date={job.date} 
            priority={job.priority} 
          />
        ))}
      </div>
    </div>
  );
};
