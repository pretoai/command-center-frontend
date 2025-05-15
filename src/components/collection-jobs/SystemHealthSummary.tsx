
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

export const SystemHealthSummary = () => {
  // Mock data for system metrics
  const systemMetrics = [
    { name: 'CPU Usage', value: 65 },
    { name: 'Memory', value: 82 },
    { name: 'Network', value: 48 },
    { name: 'Storage I/O', value: 30 }
  ];
  
  // Mock data for throughput chart
  const throughputData = [
    { time: '00:00', value: 20 },
    { time: '04:00', value: 15 },
    { time: '08:00', value: 25 },
    { time: '12:00', value: 70 },
    { time: '16:00', value: 55 },
    { time: '20:00', value: 35 },
    { time: 'now', value: 40 }
  ];
  
  // Collection performance metrics
  const performanceMetrics = {
    successRate: 93,
    avgDuration: '24.3 min',
    lastDayJobs: 48
  };

  // Helper function to get progress bar color based on value
  const getProgressColor = (value: number) => {
    if (value > 80) return 'bg-destructive';
    if (value > 60) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">System Health</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium mb-2">Resource Utilization</h4>
            <div className="space-y-3">
              {systemMetrics.map((metric) => (
                <div key={metric.name} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{metric.name}</span>
                    <span className="text-muted-foreground">{metric.value}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full ${getProgressColor(metric.value)}`} 
                      style={{ width: `${metric.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-medium mb-2">Collection Performance</h4>
            <div className="grid grid-cols-3 gap-2 text-center mb-3">
              <div className="bg-muted/50 rounded-md p-2">
                <div className="text-2xl font-bold text-green-600">{performanceMetrics.successRate}%</div>
                <div className="text-xs text-muted-foreground">Success Rate</div>
              </div>
              <div className="bg-muted/50 rounded-md p-2">
                <div className="text-2xl font-bold">{performanceMetrics.avgDuration}</div>
                <div className="text-xs text-muted-foreground">Avg. Duration</div>
              </div>
              <div className="bg-muted/50 rounded-md p-2">
                <div className="text-2xl font-bold">{performanceMetrics.lastDayJobs}</div>
                <div className="text-xs text-muted-foreground">Last 24h Jobs</div>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-medium mb-2">Throughput (last 24h)</h4>
            <div className="h-28">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={throughputData}>
                  <XAxis 
                    dataKey="time" 
                    axisLine={false} 
                    tickLine={false}
                    tick={{ fontSize: 10 }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '6px',
                      fontSize: '12px',
                      padding: '4px 8px'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#9b87f5"
                    strokeWidth={2}
                    fill="#9b87f550"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
