
import React, { useRef, useEffect, useState } from 'react';
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { CityDetailDialog } from "./CityDetailDialog";
import { City } from "@/types/city";

interface CityMapProps {
  cities: City[];
  loading: boolean;
  searchQuery: string;
}

export const CityMap = ({ cities, loading, searchQuery }: CityMapProps) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  
  // Filter cities based on search query
  const filteredCities = cities.filter(city => 
    city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    // In a real implementation, this would initialize a map library like Mapbox or Leaflet
    // For now, we'll just display a placeholder message
    
    // The map implementation would include:
    // 1. Initializing the map
    // 2. Adding markers for each city
    // 3. Color coding markers based on city status
    // 4. Adding click handlers to show city details
    // 5. Managing zoom and pan controls
    
    return () => {
      // Cleanup function would remove the map instance
    };
  }, [filteredCities]);

  const handleCityClick = (city: City) => {
    setSelectedCity(city);
    setDetailOpen(true);
  };

  if (loading) {
    return <Skeleton className="w-full h-[500px] rounded-lg" />;
  }

  return (
    <>
      <Card className="relative w-full h-[500px] overflow-hidden">
        <div ref={mapContainerRef} className="w-full h-full bg-slate-100 flex items-center justify-center">
          <div className="text-center p-6">
            <h3 className="text-lg font-medium mb-2">Interactive Map Coming Soon</h3>
            <p className="text-muted-foreground mb-4">
              This view will display an interactive world map with {filteredCities.length} city locations.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {filteredCities.slice(0, 10).map((city) => (
                <Button 
                  key={city.id} 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleCityClick(city)}
                >
                  <div 
                    className={`w-2 h-2 rounded-full mr-2 ${
                      city.status === 'active' ? 'bg-green-500' : 
                      city.status === 'inSetup' ? 'bg-yellow-500' : 
                      'bg-gray-500'
                    }`} 
                  />
                  {city.name}
                </Button>
              ))}
              {filteredCities.length > 10 && (
                <Button variant="ghost" size="sm">+ {filteredCities.length - 10} more</Button>
              )}
            </div>
          </div>
        </div>
      </Card>
      
      {selectedCity && (
        <CityDetailDialog 
          city={selectedCity} 
          open={detailOpen} 
          onOpenChange={setDetailOpen} 
        />
      )}
    </>
  );
};
