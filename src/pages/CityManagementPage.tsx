
import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, LayoutGrid, List, Filter, Map, Export, CheckSquare } from "lucide-react";
import { CityList } from "@/components/city/CityList";
import { CityMap } from "@/components/city/CityMap";
import { AddCityDialog } from "@/components/city/AddCityDialog";
import { useCityData } from "@/hooks/useCityData";
import { CityFilterDrawer } from "@/components/city/CityFilterDrawer";
import { BulkActionsMenu } from "@/components/city/BulkActionsMenu";

const CityManagementPage = () => {
  const [view, setView] = useState<'list' | 'map'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [addCityOpen, setAddCityOpen] = useState(false);

  const { cities, cityCount, loading, selectedCities, setSelectedCities } = useCityData();

  return (
    <DashboardLayout>
      <div className="flex flex-col h-full">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold">City Management</h1>
              <div className="flex items-center mt-1 text-sm text-muted-foreground">
                <span>{cityCount.active} active cities</span>
                <span className="mx-2">•</span>
                <Badge variant="outline" className="text-xs">Global Coverage: {cityCount.coveragePercentage}%</Badge>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button size="sm" onClick={() => setAddCityOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add City
              </Button>
            </div>
          </div>
          
          <div className="mt-4 flex items-center justify-between">
            <div className="w-80">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search cities..." 
                  className="pl-8" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {selectedCities.length > 0 && (
                <BulkActionsMenu 
                  selectedCount={selectedCities.length} 
                  onClear={() => setSelectedCities([])} 
                />
              )}
              <Button variant="outline" size="sm" onClick={() => setFilterOpen(true)}>
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="ghost" size="sm" className={`h-9 w-9 p-0 ${view === 'list' ? 'bg-accent' : ''}`} onClick={() => setView('list')}>
                <List className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className={`h-9 w-9 p-0 ${view === 'map' ? 'bg-accent' : ''}`} onClick={() => setView('map')}>
                <Map className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
        
        <div className="px-6 py-3 bg-muted/30 border-b flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            <span>Status:</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="h-8 px-3">
              <Badge className="mr-2 bg-green-500">{cityCount.active}</Badge>
              Active
            </Button>
            
            <Button variant="ghost" size="sm" className="h-8 px-3">
              <Badge className="mr-2 bg-yellow-500">{cityCount.inSetup}</Badge>
              In Setup
            </Button>
            
            <Button variant="ghost" size="sm" className="h-8 px-3">
              <Badge className="mr-2 bg-gray-500">{cityCount.paused}</Badge>
              Paused
            </Button>
          </div>
        </div>
        
        <Tabs defaultValue={view} value={view} onValueChange={(value) => setView(value as 'list' | 'map')} className="flex-1">
          <div className="px-4 border-b">
            <TabsList>
              <TabsTrigger value="list">List View</TabsTrigger>
              <TabsTrigger value="map">Map View</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="list" className="p-6 flex-1">
            <CityList 
              cities={cities} 
              loading={loading} 
              searchQuery={searchQuery}
              selectedCities={selectedCities}
              onSelectCities={setSelectedCities}
            />
          </TabsContent>
          
          <TabsContent value="map" className="p-6 flex-1">
            <CityMap 
              cities={cities} 
              loading={loading}
              searchQuery={searchQuery}
            />
          </TabsContent>
        </Tabs>
        
        {/* Modals and Drawers */}
        <AddCityDialog open={addCityOpen} onOpenChange={setAddCityOpen} />
        <CityFilterDrawer open={filterOpen} onOpenChange={setFilterOpen} />
      </div>
    </DashboardLayout>
  );
};

export default CityManagementPage;
