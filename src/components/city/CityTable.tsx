
import React, { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreVertical, Edit, Eye, MapIcon, Database, Play, Pause, Settings } from "lucide-react";
import { City } from '@/types/city';

interface CityTableProps {
  cities: City[];
  searchQuery: string;
  selectedCityIds: string[];
  onCitySelect: (cityIds: string[]) => void;
  onEditCity: (cityId: string) => void;
  onViewDetails: (cityId: string) => void;
  onManageBoundaries: (cityId: string, cityName: string) => void;
  onDataQuality: (cityId: string, cityName: string) => void;
  isLoading: boolean;
}

export const CityTable: React.FC<CityTableProps> = ({
  cities,
  searchQuery,
  selectedCityIds,
  onCitySelect,
  onEditCity,
  onViewDetails,
  onManageBoundaries,
  onDataQuality,
  isLoading
}) => {
  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      onCitySelect(filteredCities.map(city => city.id));
    } else {
      onCitySelect([]);
    }
  };

  const handleSelectCity = (cityId: string, checked: boolean) => {
    if (checked) {
      onCitySelect([...selectedCityIds, cityId]);
    } else {
      onCitySelect(selectedCityIds.filter(id => id !== cityId));
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      active: 'default',
      setup: 'secondary',
      paused: 'outline'
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants] || 'outline'}>{status}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const variants = {
      high: 'destructive',
      medium: 'default',
      low: 'secondary'
    } as const;
    
    return <Badge variant={variants[priority as keyof typeof variants] || 'outline'}>{priority}</Badge>;
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-12 bg-muted rounded animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox
                checked={selectedCityIds.length === filteredCities.length && filteredCities.length > 0}
                onCheckedChange={handleSelectAll}
              />
            </TableHead>
            <TableHead>City</TableHead>
            <TableHead>Region</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Data Completeness</TableHead>
            <TableHead>Active Metrics</TableHead>
            <TableHead>Last Updated</TableHead>
            <TableHead className="w-20">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredCities.map((city) => (
            <TableRow key={city.id}>
              <TableCell>
                <Checkbox
                  checked={selectedCityIds.includes(city.id)}
                  onCheckedChange={(checked) => handleSelectCity(city.id, checked as boolean)}
                />
              </TableCell>
              <TableCell>
                <div>
                  <div className="font-medium">{city.name}</div>
                  <div className="text-sm text-muted-foreground">{city.country}</div>
                </div>
              </TableCell>
              <TableCell>{city.region}</TableCell>
              <TableCell>{getStatusBadge(city.status)}</TableCell>
              <TableCell>{getPriorityBadge(city.priority)}</TableCell>
              <TableCell>
                <div className="space-y-1">
                  <Progress value={city.dataCompleteness} className="h-2" />
                  <div className="text-xs text-muted-foreground">{city.dataCompleteness}%</div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline">{city.activeMetrics}</Badge>
              </TableCell>
              <TableCell>
                <div className="text-sm">{city.lastUpdated}</div>
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onViewDetails(city.id)}>
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEditCity(city.id)}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit City
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onManageBoundaries(city.id, city.name)}>
                      <MapIcon className="h-4 w-4 mr-2" />
                      Manage Boundaries
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDataQuality(city.id, city.name)}>
                      <Database className="h-4 w-4 mr-2" />
                      Data Quality
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Settings className="h-4 w-4 mr-2" />
                      Collection Schedule
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      {city.status === 'active' ? (
                        <>
                          <Pause className="h-4 w-4 mr-2" />
                          Pause Collection
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Resume Collection
                        </>
                      )}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      
      {filteredCities.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          {searchQuery ? 'No cities found matching your search.' : 'No cities configured yet.'}
        </div>
      )}
    </div>
  );
};
