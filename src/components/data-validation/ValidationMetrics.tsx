
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const ValidationMetrics = () => {
  // Mock data for user metrics
  const userMetrics = {
    processedToday: 24,
    averageTime: '3.2m',
    acceptanceRate: 68,
    backlogItems: 7
  };
  
  // Mock data for team metrics
  const teamMetrics = {
    completionRate: 82,
    qualityScore: 94,
    consistencyRating: 89
  };
  
  // Mock data for validation by data type
  const dataTypeMetrics = [
    { name: 'Crime', validated: 65, pending: 12 },
    { name: 'Emergency', validated: 48, pending: 8 },
    { name: 'Lighting', validated: 32, pending: 5 },
    { name: 'Traffic', validated: 55, pending: 9 },
    { name: 'Transit', validated: 40, pending: 7 }
  ];
  
  return (
    <div className="border-t px-4 py-2 bg-muted/20">
      <div className="flex flex-wrap justify-between items-center">
        <div className="flex gap-2 md:gap-6">
          <div>
            <div className="text-xs text-muted-foreground mb-1">Processed Today</div>
            <div className="text-lg font-semibold">{userMetrics.processedToday}</div>
          </div>
          <Separator orientation="vertical" className="h-10" />
          <div>
            <div className="text-xs text-muted-foreground mb-1">Avg. Processing Time</div>
            <div className="text-lg font-semibold">{userMetrics.averageTime}</div>
          </div>
          <Separator orientation="vertical" className="h-10 hidden md:block" />
          <div className="hidden md:block">
            <div className="text-xs text-muted-foreground mb-1">Acceptance Rate</div>
            <div className="text-lg font-semibold">{userMetrics.acceptanceRate}%</div>
          </div>
          <Separator orientation="vertical" className="h-10 hidden md:block" />
          <div className="hidden md:block">
            <div className="text-xs text-muted-foreground mb-1">Your Backlog</div>
            <div className="text-lg font-semibold">{userMetrics.backlogItems} items</div>
          </div>
        </div>
        
        <div className="flex gap-4 items-center">
          <div className="hidden md:flex flex-col gap-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Team Quality:</span>
              <span>{teamMetrics.qualityScore}%</span>
            </div>
            <Progress value={teamMetrics.qualityScore} className="h-1 w-32" />
          </div>
          
          <div className="text-xs text-muted-foreground">
            View Full Performance
          </div>
        </div>
      </div>
    </div>
  );
};
