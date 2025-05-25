
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Eye, Pause, Play, Edit } from "lucide-react";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { City } from "@/types/city";
import { toast } from "sonner";

interface CityTableProps {
  cities: City[];
  loading: boolean;
  selectedCities: string[];
  onSelectAll: () => void;
  onSelectCity: (cityId: string) => void;
  onViewDetails: (city: City) => void;
  onEditCity: (city: City) => void;
  onToggleStatus: (city: City) => void;
}

export const CityTable = ({
  cities,
  loading,
  selectedCities,
  onSelectAll,
  onSelectCity,
  onViewDetails,
  onEditCity,
  onToggleStatus
}: CityTableProps) => {
  const statusColors = {
    active: 'bg-green-500',
    inSetup: 'bg-yellow-500',
    paused: 'bg-gray-500'
  };
  
  const priorityColors = {
    high: 'bg-red-100 text-red-800',
    medium: 'bg-amber-100 text-amber-800',
    low: 'bg-blue-100 text-blue-800'
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]">
              <Checkbox 
                checked={cities.length > 0 && selectedCities.length === cities.length} 
                onCheckedChange={onSelectAll}
              />
            </TableHead>
            <TableHead className="w-[180px]">Status</TableHead>
            <TableHead>City</TableHead>
            <TableHead>Country/Region</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Completeness</TableHead>
            <TableHead>Active Metrics</TableHead>
            <TableHead>Last Updated</TableHead>
            <TableHead>Frequency</TableHead>
            <TableHead className="w-[100px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            // Skeleton loading state
            Array(5).fill(0).map((_, i) => (
              <TableRow key={i}>
                {Array(10).fill(0).map((_, j) => (
                  <TableCell key={j}>
                    <Skeleton className="h-6 w-full" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : cities.length === 0 ? (
            <TableRow>
              <TableCell colSpan={10} className="h-24 text-center">
                No cities found.
              </TableCell>
            </TableRow>
          ) : (
            cities.map((city) => (
              <TableRow key={city.id}>
                <TableCell>
                  <Checkbox 
                    checked={selectedCities.includes(city.id)} 
                    onCheckedChange={() => onSelectCity(city.id)}
                  />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${statusColors[city.status as keyof typeof statusColors]}`} />
                    <span className="capitalize">{city.status.replace('inSetup', 'In Setup')}</span>
                  </div>
                </TableCell>
                <TableCell className="font-medium">{city.name}</TableCell>
                <TableCell>{city.country}, {city.region}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={`${priorityColors[city.priority as keyof typeof priorityColors]}`}>
                    {city.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="bg-muted h-2 w-20 rounded-full">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${city.completeness}%` }} 
                      />
                    </div>
                    <span>{city.completeness}%</span>
                  </div>
                </TableCell>
                <TableCell>{city.activeMetrics}</TableCell>
                <TableCell>{city.lastUpdated}</TableCell>
                <TableCell>{city.frequency}</TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => onViewDetails(city)}>
                      <Eye className="h-4 w-4" />
                      <span className="sr-only">View Details</span>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => onToggleStatus(city)}>
                      {city.status === 'active' ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                      <span className="sr-only">
                        {city.status === 'active' ? 'Pause City' : 'Activate City'}
                      </span>
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">More options</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onEditCity(city)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit City
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast.success("Collection triggered", { description: `Data collection for ${city.name} has been initiated.` })}>
                          Collect Data Now
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast.success("Configuration exported", { description: `Configuration for ${city.name} has been exported.` })}>
                          Export Configuration
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};
