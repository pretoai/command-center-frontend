
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Users, Clock, CheckCircle, AlertTriangle } from "lucide-react";

export const ValidationMetrics: React.FC = () => {
  // Mock metrics data
  const metrics = {
    todayProcessed: 127,
    avgProcessingTime: 3.4,
    teamAccuracyRate: 94.2,
    backlogSize: 45,
    qualityScore: 87,
    userStats: [
      { name: 'John Smith', processed: 32, accuracy: 96.5 },
      { name: 'Jane Doe', processed: 28, accuracy: 93.2 },
      { name: 'Robert Johnson', processed: 24, accuracy: 95.1 },
    ],
    categoryBreakdown: [
      { category: 'Crime Data', pending: 12, processed: 45, accuracy: 94 },
      { category: 'Traffic Safety', pending: 8, processed: 32, accuracy: 92 },
      { category: 'Emergency Response', pending: 15, processed: 28, accuracy: 96 },
      { category: 'Public Transit', pending: 10, processed: 22, accuracy: 89 },
    ]
  };

  return (
    <div className="border-t bg-muted/30 p-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Today Processed</div>
                <div className="text-2xl font-bold">{metrics.todayProcessed}</div>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
            <div className="flex items-center mt-2 text-xs">
              <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
              <span className="text-green-600">+12% from yesterday</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Avg Time</div>
                <div className="text-2xl font-bold">{metrics.avgProcessingTime}m</div>
              </div>
              <Clock className="h-8 w-8 text-blue-500" />
            </div>
            <div className="flex items-center mt-2 text-xs">
              <TrendingDown className="h-3 w-3 text-green-500 mr-1" />
              <span className="text-green-600">-0.3m faster</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Team Accuracy</div>
                <div className="text-2xl font-bold">{metrics.teamAccuracyRate}%</div>
              </div>
              <Users className="h-8 w-8 text-purple-500" />
            </div>
            <div className="flex items-center mt-2 text-xs">
              <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
              <span className="text-green-600">+1.2% this week</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Backlog</div>
                <div className="text-2xl font-bold">{metrics.backlogSize}</div>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-500" />
            </div>
            <div className="flex items-center mt-2 text-xs">
              <TrendingDown className="h-3 w-3 text-green-500 mr-1" />
              <span className="text-green-600">-8 items today</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">User Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {metrics.userStats.map((user, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-medium text-sm">{user.name}</div>
                      <div className="text-xs text-muted-foreground">{user.processed} processed</div>
                    </div>
                  </div>
                  <Badge variant={user.accuracy > 95 ? 'default' : 'secondary'}>
                    {user.accuracy}%
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Category Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {metrics.categoryBreakdown.map((category, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{category.category}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {category.pending} pending
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {category.accuracy}%
                      </Badge>
                    </div>
                  </div>
                  <Progress 
                    value={(category.processed / (category.processed + category.pending)) * 100} 
                    className="h-2"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
