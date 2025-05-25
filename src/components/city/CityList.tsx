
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
  
  const handleViewDetails = (cityId: string) => {
    const city = cities.find(c => c.id === cityId);
    if (city) {
      setActiveCity(city);
      setDetailOpen(true);
    }
  };
  
  const handleEditCity = (cityId: string) => {
    const city = cities.find(c => c.id === cityId);
    if (city) {
      setActiveCity(city);
      setEditOpen(true);
    }
  };
  
  const handleToggleStatus = (cityId: string) => {
    const city = cities.find(c => c.id === cityId);
    if (city) {
      toast.success(`${city.name} status ${city.status === 'active' ? 'paused' : 'activated'}`, {
        description: `The city has been ${city.status === 'active' ? 'paused' : 'activated'} successfully.`
      });
    }
  };

  return (
    <>
      <CityTable
        cities={filteredCities}
        searchQuery={searchQuery}
        selectedCityIds={selectedCities}
        onCitySelect={onSelectCities}
        onEditCity={handleEditCity}
        onViewDetails={handleViewDetails}
        onManageBoundaries={(cityId, cityName) => {
          console.log('Manage boundaries for:', cityId, cityName);
        }}
        onDataQuality={(cityId, cityName) => {
          console.log('Data quality for:', cityId, cityName);
        }}
        isLoading={loading}
      />
      
      {activeCity && (
        <>
          <CityDetailDialog 
            city={activeCity.id} 
            open={detailOpen} 
            onClose={() => setDetailOpen(false)} 
          />
          <EditCityDrawer 
            city={activeCity} 
            open={editOpen} 
            onOpenChange={setEditOpen}
            onCityUpdated={(updatedCity) => {
              console.log('City updated:', updatedCity);
              setEditOpen(false);
            }}
          />
        </>
      )}
    </>
  );
};
