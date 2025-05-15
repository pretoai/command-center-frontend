
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

type ActivityType = 'collection' | 'validation' | 'configuration' | 'alert';

interface Activity {
  id: string;
  type: ActivityType;
  message: string;
  user?: string;
  timestamp: string;
  status: 'success' | 'warning' | 'error';
}

interface ActivityFeedProps {
  activities: Activity[];
}

const getActivityIcon = (type: ActivityType) => {
  switch (type) {
    case 'collection':
      return '📥';
    case 'validation':
      return '✅';
    case 'configuration':
      return '⚙️';
    case 'alert':
      return '⚠️';
    default:
      return '•';
  }
};

const getStatusColor = (status: Activity['status']) => {
  switch (status) {
    case 'success':
      return 'bg-green-500';
    case 'warning':
      return 'bg-yellow-500';
    case 'error':
      return 'bg-red-500';
    default:
      return 'bg-gray-500';
  }
};

const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities }) => {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-64 px-4">
          <div className="space-y-4 py-4">
            {activities.map((activity) => (
              <div key={activity.id} className="relative pl-6">
                <div className={cn("absolute left-0 top-1.5 h-2 w-2 rounded-full", getStatusColor(activity.status))} />
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span>{getActivityIcon(activity.type)}</span>
                      <p className="text-sm font-medium leading-none">{activity.message}</p>
                    </div>
                    {activity.user && (
                      <p className="mt-1 text-xs text-muted-foreground">By {activity.user}</p>
                    )}
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {activity.timestamp}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default ActivityFeed;
