
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Play, 
  Pause, 
  Square, 
  RotateCcw, 
  Clock, 
  Database, 
  AlertCircle,
  CheckCircle,
  User,
  Calendar
} from "lucide-react";

interface JobDetailViewProps {
  isOpen: boolean;
  onClose: () => void;
  jobId: string;
}

interface JobDetail {
  id: string;
  name: string;
  status: 'scheduled' | 'queued' | 'running' | 'completed' | 'failed';
  type: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  progress: number;
  createdAt: string;
  startTime: string;
  endTime?: string;
  duration: string;
  createdBy: string;
  configuration: any;
  logs: any[];
  results: any;
}

export const JobDetailView: React.FC<JobDetailViewProps> = ({
  isOpen,
  onClose,
  jobId
}) => {
  // Mock job data - in real app, fetch based on jobId
  const [job] = useState<JobDetail>({
    id: jobId,
    name: 'Crime Data Collection - Chicago Downtown',
    status: 'running',
    type: 'Crime Data/Chicago',
    priority: 'high',
    progress: 65,
    createdAt: '2025-05-15 08:30',
    startTime: '2025-05-15 09:00',
    duration: '45m (est.)',
    createdBy: 'admin@preto.ai',
    configuration: {
      sources: ['Police API', 'Emergency Services'],
      metrics: ['Crime Rate', 'Response Time'],
      frequency: 'Daily'
    },
    logs: [
      { time: '09:00:15', level: 'INFO', message: 'Job started successfully' },
      { time: '09:05:22', level: 'INFO', message: 'Connected to Police API' },
      { time: '09:12:45', level: 'WARNING', message: 'Rate limit approaching for Emergency Services API' },
      { time: '09:15:10', level: 'INFO', message: 'Processing 1,247 records' }
    ],
    results: {
      recordsProcessed: 1247,
      recordsNew: 45,
      recordsUpdated: 203,
      recordsSkipped: 12,
      errorCount: 2
    }
  });

  const getStatusIcon = () => {
    switch (job.status) {
      case 'running': return <Play className="h-4 w-4 text-green-500" />;
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'failed': return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'queued': return <Clock className="h-4 w-4 text-blue-500" />;
      case 'scheduled': return <Calendar className="h-4 w-4 text-gray-500" />;
      default: return null;
    }
  };

  const getPriorityColor = () => {
    switch (job.priority) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-blue-500';
      case 'low': return 'bg-gray-500';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {getStatusIcon()}
            {job.name}
          </DialogTitle>
          <DialogDescription className="flex items-center gap-4">
            <span>Job ID: {job.id}</span>
            <Badge className={getPriorityColor()}>
              {job.priority.charAt(0).toUpperCase() + job.priority.slice(1)} Priority
            </Badge>
            <Badge variant="outline">{job.status}</Badge>
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-2 mb-4">
          <Button size="sm" disabled={job.status !== 'running'}>
            <Pause className="h-4 w-4 mr-1" />
            Pause
          </Button>
          <Button size="sm" disabled={job.status === 'running'}>
            <Play className="h-4 w-4 mr-1" />
            Resume
          </Button>
          <Button size="sm" variant="outline" disabled={job.status !== 'running'}>
            <Square className="h-4 w-4 mr-1" />
            Stop
          </Button>
          <Button size="sm" variant="outline" disabled={job.status === 'running'}>
            <RotateCcw className="h-4 w-4 mr-1" />
            Restart
          </Button>
        </div>

        <Tabs defaultValue="overview" className="flex-1">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
            <TabsTrigger value="config">Configuration</TabsTrigger>
            <TabsTrigger value="logs">Logs</TabsTrigger>
            <TabsTrigger value="results">Results</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="text-sm text-muted-foreground">Created</div>
                  <div className="font-medium">{job.createdAt}</div>
                  <div className="text-xs text-muted-foreground flex items-center mt-1">
                    <User className="h-3 w-3 mr-1" />
                    {job.createdBy}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="text-sm text-muted-foreground">Started</div>
                  <div className="font-medium">{job.startTime}</div>
                  <div className="text-xs text-muted-foreground">
                    Duration: {job.duration}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <div className="text-sm text-muted-foreground">Progress</div>
                  <div className="font-medium">{job.progress}%</div>
                  <Progress value={job.progress} className="mt-1" />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="progress" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Execution Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span>Overall Progress</span>
                    <span>{job.progress}%</span>
                  </div>
                  <Progress value={job.progress} className="h-2" />
                  
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Current Phase</div>
                      <div className="font-medium">Data Collection</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">ETA</div>
                      <div className="font-medium">15 minutes</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="config" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Job Configuration</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <div className="text-sm text-muted-foreground">Data Sources</div>
                    <div className="flex gap-2 mt-1">
                      {job.configuration.sources.map((source: string) => (
                        <Badge key={source} variant="outline">{source}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Metrics</div>
                    <div className="flex gap-2 mt-1">
                      {job.configuration.metrics.map((metric: string) => (
                        <Badge key={metric} variant="outline">{metric}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Frequency</div>
                    <div className="font-medium">{job.configuration.frequency}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="logs" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Execution Logs</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-64">
                  <div className="space-y-2">
                    {job.logs.map((log, index) => (
                      <div key={index} className="flex gap-3 text-sm font-mono">
                        <span className="text-muted-foreground">{log.time}</span>
                        <span className={`font-medium ${
                          log.level === 'ERROR' ? 'text-red-500' :
                          log.level === 'WARNING' ? 'text-yellow-500' :
                          'text-green-500'
                        }`}>
                          {log.level}
                        </span>
                        <span>{log.message}</span>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="results" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Collection Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Records Processed</div>
                    <div className="text-2xl font-bold">{job.results.recordsProcessed.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">New Records</div>
                    <div className="text-2xl font-bold text-green-600">{job.results.recordsNew}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Updated Records</div>
                    <div className="text-2xl font-bold text-blue-600">{job.results.recordsUpdated}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Errors</div>
                    <div className="text-2xl font-bold text-red-600">{job.results.errorCount}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
