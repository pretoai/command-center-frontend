
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

// Mock data for system health
const resourceUsageData = [
  { name: "CPU", used: 45, available: 55 },
  { name: "Memory", used: 65, available: 35 },
  { name: "Storage", used: 30, available: 70 },
  { name: "API Quota", used: 80, available: 20 },
];

const performanceData = [
  { name: "00:00", value: 12 },
  { name: "03:00", value: 8 },
  { name: "06:00", value: 5 },
  { name: "09:00", value: 15 },
  { name: "12:00", value: 25 },
  { name: "15:00", value: 32 },
  { name: "18:00", value: 20 },
  { name: "21:00", value: 14 },
];

const errorData = [
  { name: "Mon", errors: 3 },
  { name: "Tue", errors: 5 },
  { name: "Wed", errors: 2 },
  { name: "Thu", errors: 7 },
  { name: "Fri", errors: 4 },
  { name: "Sat", errors: 0 },
  { name: "Sun", errors: 1 },
];

const SystemHealthSection = () => {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>System Health</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="resources">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="resources">Resource Utilization</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="errors">Errors</TabsTrigger>
          </TabsList>
          
          <TabsContent value="resources" className="mt-4">
            <ChartContainer className="h-64" config={{ used: { color: "#8a2be2" }, available: { color: "#dcdce6" } }}>
              <BarChart data={resourceUsageData} layout="vertical" barGap={0} barSize={20}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tickFormatter={(value) => `${value}%`} />
                <YAxis type="category" dataKey="name" width={80} />
                <Tooltip 
                  content={({active, payload}) => (
                    <ChartTooltipContent active={active} payload={payload} />
                  )}
                />
                <Bar dataKey="used" stackId="a" fill="var(--color-used)" />
                <Bar dataKey="available" stackId="a" fill="var(--color-available)" />
              </BarChart>
            </ChartContainer>
          </TabsContent>
          
          <TabsContent value="performance" className="mt-4">
            <ChartContainer className="h-64" config={{ value: { color: "#20B2AA" } }}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis label={{ value: 'Response Time (ms)', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  content={({active, payload}) => (
                    <ChartTooltipContent active={active} payload={payload} />
                  )}
                />
                <Line type="monotone" dataKey="value" stroke="var(--color-value)" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ChartContainer>
          </TabsContent>
          
          <TabsContent value="errors" className="mt-4">
            <ChartContainer className="h-64" config={{ errors: { color: "#F44336" } }}>
              <BarChart data={errorData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip 
                  content={({active, payload}) => (
                    <ChartTooltipContent active={active} payload={payload} />
                  )}
                />
                <Bar dataKey="errors" fill="var(--color-errors)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default SystemHealthSection;
