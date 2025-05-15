
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  ChevronLeft, Play, Pause, Clock, AlertCircle, CheckCircle, 
  FileJson, FileText, FileSpreadsheet, Calendar
} from "lucide-react";
import { formatDistance, format } from "date-fns";

type JobDetailProps = {
  jobId: string;
  onClose: () => void;
};

export const JobDetailView: React.FC<JobDetailProps> = ({ jobId, onClose }) => {
  // In a real app, you would fetch the job details from an API
  // This is mock data for demonstration
  const job = {
    id: jobId,
    type: "Full City Update",
    description: "Comprehensive update of all safety metrics for San Francisco",
    status: "Running",
    progress: 64,
    createdAt: new Date(2025, 4, 10, 8, 30),
    scheduledAt: new Date(2025, 4, 14, 9, 0),
    startedAt: new Date(2025, 4, 14, 9, 0),
    estimatedEndTime: new Date(2025, 4, 14, 10, 30),
    duration: "1h 30m",
    createdBy: "John Smith",
    cpu: 45,
    memory: 62,
    cities: ["San Francisco"],
    metrics: ["Crime Rate", "Emergency Response Time", "Street Lighting"],
    sources: ["Police Department API", "City Services Database", "Public Works Data"],
    dependencies: [
      { id: "JOB-235", name: "Data Source Refresh", status: "Completed" },
      { id: "JOB-241", name: "Index Update", status: "Completed" }
    ],
    subTasks: [
      { id: 1, name: "Initialize collection", status: "Completed", progress: 100 },
      { id: 2, name: "Crime Rate collection", status: "Completed", progress: 100 },
      { id: 3, name: "Emergency Response Time collection", status: "In Progress", progress: 75 },
      { id: 4, name: "Street Lighting collection", status: "Pending", progress: 0 },
      { id: 5, name: "Data validation", status: "Pending", progress: 0 },
      { id: 6, name: "Index update", status: "Pending", progress: 0 }
    ],
    results: {
      itemsCollected: 1456,
      newItems: 234,
      updatedItems: 512,
      unchangedItems: 710,
      validationFailures: 12,
      dataQualityScore: 94,
      impactScore: "Medium"
    },
    logs: [
      { time: "09:00:05", level: "INFO", message: "Job started successfully" },
      { time: "09:00:12", level: "INFO", message: "Initializing collection for San Francisco" },
      { time: "09:05:32", level: "INFO", message: "Crime Rate collection completed" },
      { time: "09:15:47", level: "WARNING", message: "Slow response from Emergency Services API" },
      { time: "09:22:18", level: "ERROR", message: "Failed to retrieve lighting data for Downtown district. Retrying..." },
      { time: "09:23:05", level: "INFO", message: "Retry successful, continuing collection" },
      { time: "09:30:45", level: "INFO", message: "Emergency Response Time collection at 75%" }
    ]
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "Completed": return <Badge className="bg-green-500">Completed</Badge>;
      case "In Progress": return <Badge className="bg-blue-500">In Progress</Badge>;
      case "Pending": return <Badge className="bg-gray-400">Pending</Badge>;
      case "Failed": return <Badge className="bg-red-500">Failed</Badge>;
      case "Running": return <Badge className="bg-blue-500">Running</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  const getLogLevelBadge = (level: string) => {
    switch(level) {
      case "INFO": return <Badge variant="outline" className="text-blue-500 border-blue-500">INFO</Badge>;
      case "WARNING": return <Badge variant="outline" className="text-yellow-500 border-yellow-500">WARNING</Badge>;
      case "ERROR": return <Badge variant="outline" className="text-red-500 border-red-500">ERROR</Badge>;
      default: return <Badge variant="outline">{level}</Badge>;
    }
  };

  return (
    <div className="bg-background p-6 h-full overflow-y-auto">
      <div className="flex items-center mb-6">
        <Button variant="ghost" onClick={onClose} className="mr-4">
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Jobs
        </Button>
        <h2 className="text-2xl font-bold">Job Details: {job.id}</h2>
        <div className="ml-auto flex gap-2">
          {job.status === "Running" ? (
            <Button variant="outline" size="sm">
              <Pause className="h-4 w-4 mr-2" />
              Pause
            </Button>
          ) : (
            <Button variant="outline" size="sm">
              <Play className="h-4 w-4 mr-2" />
              Resume
            </Button>
          )}
          <Button variant="destructive" size="sm">Terminate</Button>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              {getStatusBadge(job.status)}
              <Progress value={job.progress} className="ml-4 h-2 flex-grow" />
              <span className="ml-2 text-sm font-medium">{job.progress}%</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Timing</CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-1">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Started:</span>
              <span className="font-medium">{format(job.startedAt, "MMM d, yyyy HH:mm")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Estimated completion:</span>
              <span className="font-medium">{format(job.estimatedEndTime, "HH:mm")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Duration:</span>
              <span className="font-medium">{job.duration}</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Resources</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>CPU</span>
                <span className="text-muted-foreground">{job.cpu}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="h-2 rounded-full bg-blue-500" 
                  style={{ width: `${job.cpu}%` }}
                ></div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>Memory</span>
                <span className="text-muted-foreground">{job.memory}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="h-2 rounded-full bg-blue-500" 
                  style={{ width: `${job.memory}%` }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="configuration">Configuration</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Job Information</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <div className="text-muted-foreground mb-1">Job Type</div>
                    <div className="font-medium">{job.type}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Description</div>
                    <div className="font-medium">{job.description}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Created By</div>
                    <div className="font-medium">{job.createdBy}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Created At</div>
                    <div className="font-medium">{format(job.createdAt, "MMM d, yyyy HH:mm")}</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="text-muted-foreground mb-1">Cities</div>
                    <div className="font-medium">{job.cities.join(", ")}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Metrics</div>
                    <div className="font-medium">{job.metrics.join(", ")}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Sources</div>
                    <div className="font-medium">{job.sources.join(", ")}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Dependencies</div>
                    <div className="flex flex-wrap gap-2">
                      {job.dependencies.map(dep => (
                        <Badge key={dep.id} variant="outline">
                          {dep.id} - {dep.name} ({dep.status})
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="configuration" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Job Configuration</CardTitle>
              <CardDescription>All parameters for this job</CardDescription>
            </CardHeader>
            <CardContent className="text-sm">
              {/* Configuration details would go here */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="font-medium mb-2">Scheduling</div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Scheduled Time:</span>
                      <span>{format(job.scheduledAt, "MMM d, yyyy HH:mm")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Recurrence:</span>
                      <span>One-time job</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Priority:</span>
                      <span>Medium</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Timeout:</span>
                      <span>2h</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="font-medium mb-2">Notification Settings</div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">On Success:</span>
                      <span>Yes - Email</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">On Failure:</span>
                      <span>Yes - Email, Slack</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Recipients:</span>
                      <span>data-team@example.com</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Slack Channel:</span>
                      <span>#data-alerts</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <div className="font-medium mb-2">Advanced Options</div>
                <div className="border rounded-md p-4 bg-muted/50">
                  <pre className="whitespace-pre-wrap text-xs">
                    {JSON.stringify({
                      validateResults: true,
                      maxRetries: 3,
                      retryDelay: "60s",
                      dependencies: ["JOB-235", "JOB-241"],
                      postJobActions: ["updateDataIndexes", "notifySubscribers"]
                    }, null, 2)}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="progress" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Collection Progress</CardTitle>
              <CardDescription>Step-by-step completion status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {job.subTasks.map(task => (
                  <div key={task.id} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{task.name}</span>
                      <span>
                        {getStatusBadge(task.status)}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          task.status === "Completed" ? "bg-green-500" : 
                          task.status === "In Progress" ? "bg-blue-500" : 
                          "bg-gray-300"}`} 
                        style={{ width: `${task.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="text-muted-foreground">Estimated time remaining:</span>
                </div>
                <span className="font-medium">32 minutes</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="results" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Collection Results</CardTitle>
              <CardDescription>Statistics and metrics from the collection job</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-muted/50 rounded-md p-3 text-center">
                  <div className="text-3xl font-bold">{job.results.itemsCollected}</div>
                  <div className="text-sm text-muted-foreground">Items Collected</div>
                </div>
                <div className="bg-muted/50 rounded-md p-3 text-center">
                  <div className="text-3xl font-bold text-green-500">{job.results.newItems}</div>
                  <div className="text-sm text-muted-foreground">New Items</div>
                </div>
                <div className="bg-muted/50 rounded-md p-3 text-center">
                  <div className="text-3xl font-bold text-blue-500">{job.results.updatedItems}</div>
                  <div className="text-sm text-muted-foreground">Updated Items</div>
                </div>
              </div>
              
              <div className="mt-6">
                <h4 className="text-sm font-medium mb-3">Data Quality Metrics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Quality Score</span>
                    <div className="flex items-center">
                      <Progress value={job.results.dataQualityScore} className="w-40 h-2 mr-2" />
                      <span className="text-sm font-medium">{job.results.dataQualityScore}%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Validation Failures</span>
                    <Badge variant="outline" className="text-red-500 border-red-500">
                      {job.results.validationFailures}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Impact on Safety Scores</span>
                    <Badge>{job.results.impactScore}</Badge>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex flex-wrap gap-2">
                <Button variant="outline" size="sm">
                  <FileJson className="h-4 w-4 mr-2" />
                  Export as JSON
                </Button>
                <Button variant="outline" size="sm">
                  <FileSpreadsheet className="h-4 w-4 mr-2" />
                  Export as CSV
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Job Logs</CardTitle>
              <div className="flex justify-between items-center mt-2">
                <div className="flex gap-2">
                  <Badge variant="outline" className="cursor-pointer">All Levels</Badge>
                  <Badge variant="outline" className="cursor-pointer text-blue-500 border-blue-500">INFO</Badge>
                  <Badge variant="outline" className="cursor-pointer text-yellow-500 border-yellow-500">WARNING</Badge>
                  <Badge variant="outline" className="cursor-pointer text-red-500 border-red-500">ERROR</Badge>
                </div>
                <Button variant="outline" size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  Export Logs
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="border rounded-md overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">Time</TableHead>
                      <TableHead className="w-[100px]">Level</TableHead>
                      <TableHead>Message</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {job.logs.map((log, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-mono">{log.time}</TableCell>
                        <TableCell>{getLogLevelBadge(log.level)}</TableCell>
                        <TableCell>{log.message}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <div className="mt-6 flex justify-between">
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <FileJson className="h-4 w-4 mr-2" />
            Export Configuration
          </Button>
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Export Schedule
          </Button>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Clone Job</Button>
          <Button variant="destructive" size="sm">Cancel Job</Button>
        </div>
      </div>
    </div>
  );
};
