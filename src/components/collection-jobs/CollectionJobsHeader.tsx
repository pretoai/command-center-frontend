
import React from 'react';
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";

interface CollectionJobsHeaderProps {
  stats: {
    activeJobs: number;
    queueSize: number;
    systemLoad: number;
  };
  activeView: 'list' | 'board' | 'calendar';
  setActiveView: (view: 'list' | 'board' | 'calendar') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onCreateJob: () => void;
}

export const CollectionJobsHeader: React.FC<CollectionJobsHeaderProps> = ({
  stats,
  activeView,
  setActiveView,
  searchQuery,
  setSearchQuery,
  onCreateJob
}) => {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Collection Job Manager</h1>
          <p className="text-muted-foreground">Schedule and monitor data collection operations</p>
        </div>
        <Button onClick={onCreateJob} className="w-full sm:w-auto">Create Job</Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="text-muted-foreground text-sm">Active Jobs</div>
          <div className="text-2xl font-bold">{stats.activeJobs}</div>
        </Card>
        <Card className="p-4">
          <div className="text-muted-foreground text-sm">Queue Size</div>
          <div className="text-2xl font-bold">{stats.queueSize}</div>
        </Card>
        <Card className="p-4">
          <div className="text-muted-foreground text-sm">System Load</div>
          <div className="flex items-center">
            <div className="text-2xl font-bold mr-2">{stats.systemLoad}%</div>
            <div className="w-full bg-muted rounded-full h-2.5">
              <div 
                className={`h-2.5 rounded-full ${stats.systemLoad > 80 ? 'bg-destructive' : stats.systemLoad > 50 ? 'bg-yellow-500' : 'bg-green-500'}`} 
                style={{ width: `${stats.systemLoad}%` }}
              ></div>
            </div>
          </div>
        </Card>
      </div>
      
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search jobs..."
            className="pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <Tabs defaultValue={activeView} onValueChange={(v) => setActiveView(v as any)}>
          <TabsList>
            <TabsTrigger value="list">List</TabsTrigger>
            <TabsTrigger value="board">Board</TabsTrigger>
            <TabsTrigger value="calendar">Calendar</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
};
