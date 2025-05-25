
import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { CityTable } from '@/components/city/CityTable';
import { CityMap } from '@/components/city/CityMap';
import { CityFilterDrawer } from '@/components/city/CityFilterDrawer';
import { AddCityDialog } from '@/components/city/AddCityDialog';
import { EditCityDrawer } from '@/components/city/EditCityDrawer';
import { CityDetailDialog } from '@/components/city/CityDetailDialog';
import { BulkActionsMenu } from '@/components/city/BulkActionsMenu';
import { GeographicBoundaryModal } from '@/components/city/GeographicBoundaryModal';
import { DataQualityModal } from '@/components/city/DataQualityModal';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Filter, 
  Plus, 
  MapIcon, 
  List, 
  Map as MapIconAlt,
  Database,
  Settings,
  Users
} from "lucide-react";
import { useCityData } from '@/hooks/useCityData';

const CityManagementPage = () => {
  const [view, setView] = useState<'table' | 'map'>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedCityIds, setSelectedCityIds] = useState<string[]>([]);
  const [editingCity, setEditingCity] = useState<string | null>(null);
  const [detailCity, setDetailCity] = useState<string | null>(null);
  const [boundaryCity, setBoundaryCity] = useState<{ id: string; name: string } | null>(null);
  const [qualityCity, setQualityCity] = useState<{ id: string; name: string } | null>(null);
  
  const { cities, loading } = useCityData();

  const handleCitySelect = (cityIds: string[]) => {
    setSelectedCityIds(cityIds);
  };

  const handleEditCity = (cityId: string) => {
    setEditingCity(cityId);
  };

  const handleViewDetails = (cityId: string) => {
    setDetailCity(cityId);
  };

  const handleManageBoundaries = (cityId: string, cityName: string) => {
    setBoundaryCity({ id: cityId, name: cityName });
  };

  const handleDataQuality = (cityId: string, cityName: string) => {
    setQualityCity({ id: cityId, name: cityName });
  };

  const activeCities = cities?.filter(city => city.status === 'active').length || 0;
  const totalCities = cities?.length || 0;

  const editingCityData = editingCity ? cities?.find(city => city.id === editingCity) || null : null;

  return (
    <DashboardLayout>
      <div className="container p-6 mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">City Management</h1>
            <p className="text-muted-foreground">
              Manage cities and configure data collection settings
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline">
              {activeCities} Active
            </Badge>
            <Badge variant="secondary">
              {totalCities} Total
            </Badge>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search cities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setIsFilterOpen(true)}
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            {selectedCityIds.length > 0 && (
              <BulkActionsMenu 
                selectedCities={selectedCityIds}
                onAction={(action) => {
                  console.log('Bulk action:', action);
                  setSelectedCityIds([]);
                }}
                onClear={() => setSelectedCityIds([])}
              />
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <Tabs value={view} onValueChange={(value) => setView(value as 'table' | 'map')}>
              <TabsList>
                <TabsTrigger value="table" className="flex items-center gap-2">
                  <List className="h-4 w-4" />
                  Table
                </TabsTrigger>
                <TabsTrigger value="map" className="flex items-center gap-2">
                  <MapIconAlt className="h-4 w-4" />
                  Map
                </TabsTrigger>
              </TabsList>
            </Tabs>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add City
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {view === 'table' ? (
            <CityTable
              cities={cities || []}
              searchQuery={searchQuery}
              selectedCityIds={selectedCityIds}
              onCitySelect={handleCitySelect}
              onEditCity={handleEditCity}
              onViewDetails={handleViewDetails}
              onManageBoundaries={handleManageBoundaries}
              onDataQuality={handleDataQuality}
              isLoading={loading}
            />
          ) : (
            <CityMap
              cities={cities || []}
              onCityClick={(city) => setDetailCity(city.id)}
            />
          )}
        </div>

        {/* Modals and Drawers */}
        <CityFilterDrawer
          open={isFilterOpen}
          onOpenChange={setIsFilterOpen}
          onApplyFilters={(filters) => {
            console.log('Applied filters:', filters);
            setIsFilterOpen(false);
          }}
        />

        <AddCityDialog
          open={isAddDialogOpen}
          onOpenChange={setIsAddDialogOpen}
          onCityAdded={(city) => {
            console.log('City added:', city);
            setIsAddDialogOpen(false);
          }}
        />

        {editingCityData && (
          <EditCityDrawer
            city={editingCityData}
            open={!!editingCity}
            onOpenChange={(open) => {
              if (!open) setEditingCity(null);
            }}
            onCityUpdated={(city) => {
              console.log('City updated:', city);
              setEditingCity(null);
            }}
          />
        )}

        {detailCity && (
          <CityDetailDialog
            city={detailCity}
            open={!!detailCity}
            onClose={() => setDetailCity(null)}
          />
        )}

        {boundaryCity && (
          <GeographicBoundaryModal
            isOpen={!!boundaryCity}
            onClose={() => setBoundaryCity(null)}
            cityId={boundaryCity.id}
            cityName={boundaryCity.name}
          />
        )}

        {qualityCity && (
          <DataQualityModal
            isOpen={!!qualityCity}
            onClose={() => setQualityCity(null)}
            cityId={qualityCity.id}
            cityName={qualityCity.name}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

export default CityManagementPage;
