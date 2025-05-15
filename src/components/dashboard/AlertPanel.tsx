
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

type AlertSeverity = 'critical' | 'warning' | 'info';

interface Alert {
  id: string;
  title: string;
  description: string;
  severity: AlertSeverity;
  timestamp: string;
}

interface AlertPanelProps {
  alerts: Alert[];
  onAcknowledge?: (alertId: string) => void;
  onInvestigate?: (alertId: string) => void;
  onDismiss?: (alertId: string) => void;
}

const getSeverityColor = (severity: AlertSeverity) => {
  switch (severity) {
    case 'critical':
      return 'bg-red-500';
    case 'warning':
      return 'bg-yellow-500';
    case 'info':
      return 'bg-blue-500';
    default:
      return 'bg-gray-500';
  }
};

const getSeverityBadge = (severity: AlertSeverity) => {
  switch (severity) {
    case 'critical':
      return <Badge variant="destructive">Critical</Badge>;
    case 'warning':
      return <Badge variant="outline" className="border-yellow-500 text-yellow-500">Warning</Badge>;
    case 'info':
      return <Badge variant="secondary">Info</Badge>;
    default:
      return null;
  }
};

const AlertPanel: React.FC<AlertPanelProps> = ({ 
  alerts,
  onAcknowledge = () => {},
  onInvestigate = () => {},
  onDismiss = () => {}
}) => {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Active Alerts</CardTitle>
          {alerts.length > 0 && (
            <Badge variant="destructive" className="text-xs">
              {alerts.filter(a => a.severity === 'critical').length} Critical
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {alerts.length === 0 ? (
          <div className="flex h-32 items-center justify-center">
            <p className="text-sm text-muted-foreground">No active alerts</p>
          </div>
        ) : (
          <ScrollArea className="h-64">
            <div className="space-y-4 p-4">
              {alerts.map((alert) => (
                <div key={alert.id} className="rounded-lg border p-4 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`h-3 w-3 rounded-full ${getSeverityColor(alert.severity)}`} />
                      <h4 className="font-medium">{alert.title}</h4>
                    </div>
                    {getSeverityBadge(alert.severity)}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{alert.description}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => onAcknowledge(alert.id)}>
                        Acknowledge
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => onInvestigate(alert.id)}>
                        Investigate
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => onDismiss(alert.id)}>
                        Dismiss
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
};

export default AlertPanel;
