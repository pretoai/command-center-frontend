
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, ArrowRight, SkipForward, RefreshCw, AlertTriangle, X } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface FailedJobAnalysisModalProps {
  jobId: string;
  isOpen: boolean;
  onClose: () => void;
}

export const FailedJobAnalysisModal: React.FC<FailedJobAnalysisModalProps> = ({
  jobId,
  isOpen,
  onClose
}) => {
  // In a real app, you'd fetch error details from an API
  const errorDetails = {
    jobId,
    errorCode: "ERR-503",
    errorMessage: "Connection to City API timed out after 30 seconds",
    errorTime: "09:45:32",
    failedComponent: "Data Fetcher",
    failedOperation: "Fetching emergency response time data",
    stackTrace: [
      "at DataFetcher.fetchFromApi(DataFetcher.js:143)",
      "at EmergencyCollector.collect(EmergencyCollector.js:87)",
      "at JobRunner.executeStep(JobRunner.js:211)",
      "at JobRunner.run(JobRunner.js:122)"
    ],
    possibleCauses: [
      "City API server may be experiencing high load",
      "Network connectivity issues between our servers and the API",
      "Invalid authentication credentials"
    ],
    recommendedActions: [
      { id: "retry", label: "Retry with longer timeout", priority: "high" },
      { id: "skip", label: "Skip this data source", priority: "medium" },
      { id: "auth", label: "Check API credentials", priority: "medium" }
    ],
    affectedWorkflow: [
      { id: "JOB-287", name: "Data Validation", status: "Waiting" },
      { id: "JOB-290", name: "Safety Score Calculation", status: "Waiting" }
    ]
  };

  const getPriorityBadge = (priority: string) => {
    switch(priority) {
      case "high": return <Badge className="bg-red-500">High</Badge>;
      case "medium": return <Badge className="bg-yellow-500">Medium</Badge>;
      case "low": return <Badge className="bg-blue-500">Low</Badge>;
      default: return <Badge>{priority}</Badge>;
    }
  };

  const handleAction = (actionId: string) => {
    // In a real app, you'd implement the actual logic for each action
    let message = "";
    
    switch(actionId) {
      case "retry":
        message = "Job will be retried with a longer timeout";
        break;
      case "skip":
        message = "This data source will be skipped";
        break;
      case "auth":
        message = "API credentials will be checked";
        break;
      default:
        message = "Action executed";
    }
    
    toast({
      title: "Recovery Action Initiated",
      description: message
    });
    
    onClose();
  };

  const handleCancelWorkflow = () => {
    toast({
      title: "Workflow Cancelled",
      description: `Job ${jobId} and all dependent jobs have been cancelled`,
      variant: "destructive"
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-red-500" />
            <span>Failed Job Analysis</span>
          </DialogTitle>
          <DialogDescription>
            Analyzing error for job {jobId}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="p-4 bg-red-50 border border-red-200 rounded-md">
            <h3 className="font-medium text-red-800 mb-1">Error Details</h3>
            <div className="text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-red-700">Error Code:</span>
                <span className="font-mono">{errorDetails.errorCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-700">Failed At:</span>
                <span>{errorDetails.errorTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-700">Component:</span>
                <span>{errorDetails.failedComponent}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-700">Operation:</span>
                <span>{errorDetails.failedOperation}</span>
              </div>
              <div>
                <span className="text-red-700 block mb-1">Error Message:</span>
                <div className="font-mono bg-red-100 p-2 rounded text-red-900">
                  {errorDetails.errorMessage}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">Stack Trace</h3>
            <div className="bg-muted font-mono text-xs p-3 rounded-md overflow-x-auto">
              {errorDetails.stackTrace.map((line, i) => (
                <div key={i} className="py-0.5">{line}</div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">Possible Causes</h3>
            <ul className="list-disc list-inside text-sm space-y-1">
              {errorDetails.possibleCauses.map((cause, i) => (
                <li key={i}>{cause}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-3">Recommended Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {errorDetails.recommendedActions.map((action) => (
                <Card key={action.id} className="border-l-4 border-l-primary">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="font-medium">{action.label}</div>
                      {getPriorityBadge(action.priority)}
                    </div>
                    <Button 
                      className="w-full"
                      onClick={() => handleAction(action.id)}
                      variant={action.id === "retry" ? "default" : "outline"}
                    >
                      {action.id === "retry" && <RefreshCw className="h-4 w-4 mr-2" />}
                      {action.id === "skip" && <SkipForward className="h-4 w-4 mr-2" />}
                      {action.id === "auth" && <AlertTriangle className="h-4 w-4 mr-2" />}
                      Execute
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-3">Affected Workflow</h3>
            <p className="text-sm text-muted-foreground mb-3">
              The following jobs are waiting for this job to complete:
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              {errorDetails.affectedWorkflow.map((job, i) => (
                <React.Fragment key={job.id}>
                  <Badge variant="outline" className="py-1 px-3 text-sm">
                    {job.id}: {job.name}
                    <span className="ml-2 text-muted-foreground">({job.status})</span>
                  </Badge>
                  {i < errorDetails.affectedWorkflow.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button 
            variant="destructive" 
            onClick={handleCancelWorkflow}
            className="flex-1 sm:flex-none order-1 sm:order-none"
          >
            <X className="h-4 w-4 mr-2" />
            Cancel Entire Workflow
          </Button>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button variant="outline" onClick={onClose} className="flex-1 sm:flex-none">
              Close
            </Button>
            <Button 
              onClick={() => handleAction("retry")} 
              className="flex-1 sm:flex-none"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry Job
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
