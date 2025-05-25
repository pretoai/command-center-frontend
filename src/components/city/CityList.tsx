
import React, { useState } from 'react';
import { CityDetailDialog } from "./CityDetailDialog";
import { EditCityDrawer } from "./EditCityDrawer";
import { CityTable } from "./CityTable";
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

  return (
    <>
      <CityTable
        cities={filteredCities}
        loading={loading}
        selectedCities={selectedCities}
        onSelectAll={handleSelectAll}
        onSelectCity={handleSelectCity}
        onViewDetails={handleViewDetails}
        onEditCity={handleEditCity}
        onToggleStatus={handleToggleStatus}
      />
      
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
