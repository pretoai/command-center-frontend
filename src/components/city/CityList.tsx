import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Filter, MapPin, Users, Calendar, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { City } from '@/types/city';

interface CityListProps {
  searchQuery?: string;
  onCitySelect?: (city: City) => void;
  onCityEdit?: (city: City) => void;
  onCityDelete?: (city: City) => void;
}

export const CityList = ({ 
  searchQuery = "",
  onCitySelect,
  onCityEdit,
  onCityDelete 
}: CityListProps) => {
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);

  // Mock data - in a real app, this would come from an API
  const cities: City[] = [
    {
      id: '1',
      name: 'San Francisco',
      country: 'United States',
      region: 'California',
      priority: 'high',
      status: 'active',
      completeness: 85,
      activeMetrics: 12,
      lastUpdated: '2024-05-15T10:30:00Z',
      population: 875000,
      timezone: 'America/Los_Angeles'
    },
    {
      id: '2',
      name: 'London',
      country: 'United Kingdom',
      region: 'England',
      priority: 'high',
      status: 'active',
      completeness: 92,
      activeMetrics: 15,
      lastUpdated: '2024-05-15T14:45:00Z',
      population: 9000000,
      timezone: 'Europe/London'
    },
    {
      id: '3',
      name: 'Toronto',
      country: 'Canada',
      region: 'Ontario',
      priority: 'medium',
      status: 'active',
      completeness: 78,
      activeMetrics: 10,
      lastUpdated: '2024-05-15T12:20:00Z',
      population: 2930000,
      timezone: 'America/Toronto'
    }
  ];

  // ... keep existing code (filteredCities filter function)

  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(localSearchQuery.toLowerCase()) ||
    city.country.toLowerCase().includes(localSearchQuery.toLowerCase()) ||
    city.region.toLowerCase().includes(localSearchQuery.toLowerCase())
  );

  // ... keep existing code (getStatusColor and getPriorityColor functions)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'in-setup': return 'bg-yellow-100 text-yellow-800';
      case 'paused': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search cities..."
              value={localSearchQuery}
              onChange={(e) => setLocalSearchQuery(e.target.value)}
              className="pl-10 w-80"
            />
          </div>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCities.map((city) => (
          <Card 
            key={city.id} 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onCitySelect?.(city)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{city.name}</CardTitle>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={(e) => {
                      e.stopPropagation();
                      onCityEdit?.(city);
                    }}>
                      Edit City
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={(e) => {
                      e.stopPropagation();
                      onCityDelete?.(city);
                    }}>
                      Delete City
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <CardDescription className="flex items-center text-sm">
                <MapPin className="h-3 w-3 mr-1" />
                {city.region}, {city.country}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                <Badge className={getStatusColor(city.status)}>
                  {city.status}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Priority</span>
                <Badge className={getPriorityColor(city.priority)}>
                  {city.priority}
                </Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Data Complete</span>
                <span className="text-sm font-medium">{city.completeness}%</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Active Metrics</span>
                <span className="text-sm font-medium">{city.activeMetrics}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Population</span>
                <span className="text-sm font-medium flex items-center">
                  <Users className="h-3 w-3 mr-1" />
                  {city.population?.toLocaleString() || 'N/A'}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Last Updated</span>
                <span className="text-sm font-medium flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {new Date(city.lastUpdated).toLocaleDateString()}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCities.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-muted-foreground">No cities found matching your search.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
