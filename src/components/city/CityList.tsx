
import React, { useState } from 'react';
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
import { CityDetailDialog } from "./CityDetailDialog";
import { EditCityDrawer } from "./EditCityDrawer";
import { City } from "@/types/city";
import { toast } from "sonner";

interface CityListProps {
  cities: City[];
  loading: boolean;
  searchQuery: string;
  selectedCities: string[];
  onSelectCities: (cityIds: string[]) => void;
}

export const CityList = ({ 
  cities, 
  loading, 
  searchQuery,
  selectedCities,
  onSelectCities 
}: CityListProps) => {
  const [detailOpen, setDetailOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [activeCity, setActiveCity] = useState<City | null>(null);
  
  // Filter cities based on search query
  const filteredCities = cities.filter(city => 
    city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectAll = () => {
    if (selectedCities.length === filteredCities.length) {
      onSelectCities([]);
    } else {
      onSelectCities(filteredCities.map(city => city.id));
    }
  };

  const handleSelectCity = (cityId: string) => {
    if (selectedCities.includes(cityId)) {
      onSelectCities(selectedCities.filter(id => id !== cityId));
    } else {
      onSelectCities([...selectedCities, cityId]);
    }
  };
  
  const handleViewDetails = (city: City) => {
    setActiveCity(city);
    setDetailOpen(true);
  };
  
  const handleEditCity = (city: City) => {
    setActiveCity(city);
    setEditOpen(true);
  };
  
  const handleToggleStatus = (city: City) => {
    // In a real app, this would call an API to update the city status
    toast.success(`${city.name} status ${city.status === 'active' ? 'paused' : 'activated'}`, {
      description: `The city has been ${city.status === 'active' ? 'paused' : 'activated'} successfully.`
    });
  };
  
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
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">
                <Checkbox 
                  checked={filteredCities.length > 0 && selectedCities.length === filteredCities.length} 
                  onCheckedChange={handleSelectAll}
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
            ) : filteredCities.length === 0 ? (
              <TableRow>
                <TableCell colSpan={10} className="h-24 text-center">
                  No cities found.
                </TableCell>
              </TableRow>
            ) : (
              filteredCities.map((city) => (
                <TableRow key={city.id}>
                  <TableCell>
                    <Checkbox 
                      checked={selectedCities.includes(city.id)} 
                      onCheckedChange={() => handleSelectCity(city.id)}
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
                      <Button variant="ghost" size="icon" onClick={() => handleViewDetails(city)}>
                        <Eye className="h-4 w-4" />
                        <span className="sr-only">View Details</span>
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleToggleStatus(city)}>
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
                          <DropdownMenuItem onClick={() => handleEditCity(city)}>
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
      
      {activeCity && (
        <>
          <CityDetailDialog 
            city={activeCity} 
            open={detailOpen} 
            onOpenChange={setDetailOpen} 
          />
          <EditCityDrawer 
            city={activeCity} 
            open={editOpen} 
            onOpenChange={setEditOpen} 
          />
        </>
      )}
    </>
  );
};
