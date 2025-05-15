
import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export const JobsCalendar = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [view, setView] = useState<'day' | 'week' | 'month'>('month');
  
  // Mock job data for calendar
  const jobsByDate: Record<string, { count: number; types: Record<string, number> }> = {
    "2025-05-15": {
      count: 4,
      types: { high: 1, medium: 2, low: 1 }
    },
    "2025-05-16": {
      count: 2,
      types: { medium: 1, low: 1 }
    },
    "2025-05-17": {
      count: 3,
      types: { high: 2, medium: 1 }
    },
    "2025-05-20": {
      count: 1,
      types: { low: 1 }
    }
  };
  
  // Generate dummy hours for the day view
  const hoursOfDay = Array.from({ length: 24 }, (_, i) => {
    const hour = i.toString().padStart(2, '0');
    return `${hour}:00`;
  });
  
  // Mock job events for the selected day
  const selectedDateStr = date ? date.toISOString().split('T')[0] : '';
  const eventsForDay = [
    { time: '09:00', title: 'Crime Data/Chicago', status: 'running', duration: '45m' },
    { time: '12:00', title: 'Social Media/Miami', status: 'queued', duration: '60m' },
    { time: '13:30', title: 'Emergency Calls/Boston', status: 'queued', duration: '30m' }
  ];

  return (
    <Card className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-medium">Collection Job Schedule</h3>
        <Select value={view} onValueChange={(value) => setView(value as any)}>
          <SelectTrigger className="w-[120px]">
            <SelectValue placeholder="View" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="day">Day View</SelectItem>
            <SelectItem value="week">Week View</SelectItem>
            <SelectItem value="month">Month View</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="mb-4">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border"
          modifiers={{
            hasJobs: (date) => {
              const dateStr = date.toISOString().split('T')[0];
              return dateStr in jobsByDate;
            },
          }}
          modifiersStyles={{
            hasJobs: {
              fontWeight: 'bold',
            }
          }}
          components={{
            DayContent: ({ date }) => {
              const dateStr = date.toISOString().split('T')[0];
              const jobData = jobsByDate[dateStr];
              
              if (!jobData) {
                return <div>{date.getDate()}</div>;
              }
              
              return (
                <div className="relative">
                  <div>{date.getDate()}</div>
                  <div className="flex gap-0.5 mt-0.5 justify-center">
                    {jobData.types.high && (
                      <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
                    )}
                    {jobData.types.medium && (
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                    )}
                    {jobData.types.low && (
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full"></div>
                    )}
                  </div>
                </div>
              );
            },
          }}
        />
      </div>
      
      {view === 'day' && date && (
        <div className="mt-6">
          <h4 className="font-medium mb-2">
            {date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </h4>
          <div className="space-y-2 mt-3">
            {eventsForDay.map((event, idx) => (
              <div key={idx} className="flex">
                <div className="text-sm font-medium w-16">{event.time}</div>
                <div className={`flex-1 p-2 rounded text-sm ${
                  event.status === 'running' ? 'bg-green-100 border-l-4 border-green-500' : 
                  'bg-blue-50 border-l-4 border-blue-400'
                }`}>
                  <div className="font-medium">{event.title}</div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{event.duration}</span>
                    <Badge variant={event.status === 'running' ? 'default' : 'secondary'}>
                      {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};
