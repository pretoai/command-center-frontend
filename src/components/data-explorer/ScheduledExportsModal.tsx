
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Clock, Download, Plus, Calendar as CalendarIcon, Mail, FileText } from "lucide-react";
import { format } from "date-fns";

interface ScheduledExportsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ScheduledExportsModal: React.FC<ScheduledExportsModalProps> = ({
  open,
  onOpenChange
}) => {
  const [activeTab, setActiveTab] = useState('existing');
  const [newExport, setNewExport] = useState({
    name: '',
    format: 'csv',
    frequency: 'daily',
    metrics: [] as string[],
    cities: [] as string[],
    emailRecipients: '',
    enabled: true,
    nextRun: new Date()
  });

  const existingExports = [
    {
      id: 1,
      name: 'Daily Safety Report',
      format: 'PDF',
      frequency: 'Daily',
      nextRun: '2025-05-26 06:00',
      status: 'active',
      recipients: 'team@safety.com',
      lastRun: '2025-05-25 06:00'
    },
    {
      id: 2,
      name: 'Weekly City Metrics',
      format: 'Excel',
      frequency: 'Weekly',
      nextRun: '2025-05-31 09:00',
      status: 'active',
      recipients: 'analysts@company.com',
      lastRun: '2025-05-24 09:00'
    },
    {
      id: 3,
      name: 'Monthly Summary',
      format: 'CSV',
      frequency: 'Monthly',
      nextRun: '2025-06-01 08:00',
      status: 'paused',
      recipients: 'management@company.com',
      lastRun: '2025-05-01 08:00'
    }
  ];

  const availableMetrics = [
    'Overall Safety Index',
    'Street Harassment Rate',
    'Public Transit Safety Score',
    'Night Safety Index',
    'Traffic Accidents',
    'Emergency Response Time'
  ];

  const availableCities = [
    'New York',
    'London',
    'Tokyo',
    'Sydney',
    'Berlin',
    'Toronto'
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Scheduled Exports Manager
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="existing">Existing Schedules</TabsTrigger>
            <TabsTrigger value="create">Create New Schedule</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[70vh] mt-4">
            <TabsContent value="existing" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Active Export Schedules</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Format</TableHead>
                        <TableHead>Frequency</TableHead>
                        <TableHead>Next Run</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {existingExports.map((exportItem) => (
                        <TableRow key={exportItem.id}>
                          <TableCell className="font-medium">{exportItem.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{exportItem.format}</Badge>
                          </TableCell>
                          <TableCell>{exportItem.frequency}</TableCell>
                          <TableCell>{exportItem.nextRun}</TableCell>
                          <TableCell>
                            <Badge variant={exportItem.status === 'active' ? 'default' : 'secondary'}>
                              {exportItem.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm">Edit</Button>
                              <Button variant="outline" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Export History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {existingExports.map((exportItem) => (
                      <div key={exportItem.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">{exportItem.name}</div>
                          <div className="text-sm text-muted-foreground">
                            Last run: {exportItem.lastRun}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">Success</Badge>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="create" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Create New Export Schedule
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Export Name</Label>
                      <Input
                        value={newExport.name}
                        onChange={(e) => setNewExport(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Enter export name..."
                      />
                    </div>
                    <div>
                      <Label>Export Format</Label>
                      <Select value={newExport.format} onValueChange={(value) => 
                        setNewExport(prev => ({ ...prev, format: value }))
                      }>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="csv">CSV</SelectItem>
                          <SelectItem value="excel">Excel</SelectItem>
                          <SelectItem value="pdf">PDF Report</SelectItem>
                          <SelectItem value="json">JSON</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Frequency</Label>
                      <Select value={newExport.frequency} onValueChange={(value) => 
                        setNewExport(prev => ({ ...prev, frequency: value }))
                      }>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                          <SelectItem value="quarterly">Quarterly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Next Run Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start">
                            <CalendarIcon className="h-4 w-4 mr-2" />
                            {format(newExport.nextRun, "PPP")}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={newExport.nextRun}
                            onSelect={(date) => {
                              if (date) setNewExport(prev => ({ ...prev, nextRun: date }));
                            }}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  <div>
                    <Label>Select Metrics</Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {availableMetrics.map((metric) => (
                        <div key={metric} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={metric}
                            checked={newExport.metrics.includes(metric)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setNewExport(prev => ({ 
                                  ...prev, 
                                  metrics: [...prev.metrics, metric] 
                                }));
                              } else {
                                setNewExport(prev => ({ 
                                  ...prev, 
                                  metrics: prev.metrics.filter(m => m !== metric) 
                                }));
                              }
                            }}
                          />
                          <Label htmlFor={metric} className="text-sm">{metric}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Select Cities</Label>
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      {availableCities.map((city) => (
                        <div key={city} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id={city}
                            checked={newExport.cities.includes(city)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setNewExport(prev => ({ 
                                  ...prev, 
                                  cities: [...prev.cities, city] 
                                }));
                              } else {
                                setNewExport(prev => ({ 
                                  ...prev, 
                                  cities: prev.cities.filter(c => c !== city) 
                                }));
                              }
                            }}
                          />
                          <Label htmlFor={city} className="text-sm">{city}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Email Recipients</Label>
                    <Input
                      value={newExport.emailRecipients}
                      onChange={(e) => setNewExport(prev => ({ ...prev, emailRecipients: e.target.value }))}
                      placeholder="Enter email addresses separated by commas..."
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={newExport.enabled}
                      onCheckedChange={(checked) => setNewExport(prev => ({ ...prev, enabled: checked }))}
                    />
                    <Label>Enable schedule immediately</Label>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </ScrollArea>
        </Tabs>

        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          {activeTab === 'create' && (
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Schedule
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
