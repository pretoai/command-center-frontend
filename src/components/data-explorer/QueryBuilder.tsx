
import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { 
  Play, 
  Calendar as CalendarIcon,
  X
} from "lucide-react";
import { format } from "date-fns";
import { QueryConfig } from './DataExplorerLogic';

interface QueryBuilderProps {
  config: QueryConfig;
  onConfigChange: (updates: Partial<QueryConfig>) => void;
  onExecute: () => void;
  loading: boolean;
}

export const QueryBuilder: React.FC<QueryBuilderProps> = ({
  config,
  onConfigChange,
  onExecute,
  loading
}) => {
  const availableMetrics = [
    'Overall Safety Index',
    'Street Harassment Rate',
    'Public Transit Safety Score',
    'Night Safety Index',
    'Traffic Accidents',
    'Pedestrian Safety Index'
  ];

  const availableCities = [
    'New York',
    'London',
    'Tokyo',
    'Sydney',
    'Cape Town',
    'Rio de Janeiro',
    'Berlin',
    'Dubai'
  ];

  const addMetric = (metric: string) => {
    if (!config.selectedMetrics.includes(metric)) {
      onConfigChange({
        selectedMetrics: [...config.selectedMetrics, metric]
      });
    }
  };

  const removeMetric = (metric: string) => {
    onConfigChange({
      selectedMetrics: config.selectedMetrics.filter(m => m !== metric)
    });
  };

  const addCity = (city: string) => {
    if (!config.selectedCities.includes(city)) {
      onConfigChange({
        selectedCities: [...config.selectedCities, city]
      });
    }
  };

  const removeCity = (city: string) => {
    onConfigChange({
      selectedCities: config.selectedCities.filter(c => c !== city)
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric Selection */}
        <div className="space-y-2">
          <Label>Metrics</Label>
          <Select onValueChange={addMetric}>
            <SelectTrigger>
              <SelectValue placeholder="Select metrics..." />
            </SelectTrigger>
            <SelectContent>
              {availableMetrics.map(metric => (
                <SelectItem key={metric} value={metric}>
                  {metric}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex flex-wrap gap-1">
            {config.selectedMetrics.map(metric => (
              <Badge key={metric} variant="secondary" className="text-xs">
                {metric}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-3 w-3 ml-1"
                  onClick={() => removeMetric(metric)}
                >
                  <X className="h-2 w-2" />
                </Button>
              </Badge>
            ))}
          </div>
        </div>

        {/* City Selection */}
        <div className="space-y-2">
          <Label>Cities</Label>
          <Select onValueChange={addCity}>
            <SelectTrigger>
              <SelectValue placeholder="Select cities..." />
            </SelectTrigger>
            <SelectContent>
              {availableCities.map(city => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex flex-wrap gap-1">
            {config.selectedCities.map(city => (
              <Badge key={city} variant="secondary" className="text-xs">
                {city}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-3 w-3 ml-1"
                  onClick={() => removeCity(city)}
                >
                  <X className="h-2 w-2" />
                </Button>
              </Badge>
            ))}
          </div>
        </div>

        {/* Date Range */}
        <div className="space-y-2">
          <Label>Date Range</Label>
          <div className="grid grid-cols-2 gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="text-xs">
                  <CalendarIcon className="h-3 w-3 mr-1" />
                  {format(new Date(config.dateRange.start), "MMM dd")}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={new Date(config.dateRange.start)}
                  onSelect={(date) => {
                    if (date) {
                      onConfigChange({
                        dateRange: {
                          ...config.dateRange,
                          start: date.toISOString().split('T')[0]
                        }
                      });
                    }
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="text-xs">
                  <CalendarIcon className="h-3 w-3 mr-1" />
                  {format(new Date(config.dateRange.end), "MMM dd")}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={new Date(config.dateRange.end)}
                  onSelect={(date) => {
                    if (date) {
                      onConfigChange({
                        dateRange: {
                          ...config.dateRange,
                          end: date.toISOString().split('T')[0]
                        }
                      });
                    }
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Aggregation Level */}
        <div className="space-y-2">
          <Label>Aggregation Level</Label>
          <Select 
            value={config.aggregationLevel} 
            onValueChange={(value: 'raw' | 'neighborhood' | 'city' | 'regional') => 
              onConfigChange({ aggregationLevel: value })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="raw">Raw data</SelectItem>
              <SelectItem value="neighborhood">Neighborhood level</SelectItem>
              <SelectItem value="city">City level</SelectItem>
              <SelectItem value="regional">Regional level</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="text-sm text-muted-foreground">
          {config.selectedMetrics.length} metrics, {config.selectedCities.length} cities selected
        </div>
        
        <Button onClick={onExecute} disabled={loading}>
          <Play className="h-4 w-4 mr-2" />
          {loading ? 'Running Query...' : 'Run Query'}
        </Button>
      </div>
    </div>
  );
};
