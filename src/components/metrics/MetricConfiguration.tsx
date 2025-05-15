
import React, { useState } from 'react';
import { MetricHeader } from './MetricHeader';
import { MetricList } from './MetricList';
import { MetricGrid } from './MetricGrid';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MetricCategoryBar } from './MetricCategoryBar';
import { MetricStatusSummary } from './MetricStatusSummary';

export interface Metric {
  id: string;
  name: string;
  category: string;
  status: 'Active' | 'Draft' | 'Deprecated';
  description: string;
  dataSourceCount: number;
  lastUpdated: string;
  version: string;
  usedInCities: number;
  confidenceScore: number;
}

export const MetricConfiguration: React.FC = () => {
  const [view, setView] = useState<'list' | 'grid'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  
  // Mock data
  const [metrics, setMetrics] = useState<Metric[]>([
    {
      id: 'M1001',
      name: 'Overall Safety Index',
      category: 'Overall Safety',
      status: 'Active',
      description: 'Comprehensive measure of overall safety in an area',
      dataSourceCount: 8,
      lastUpdated: '2025-05-01',
      version: '2.3',
      usedInCities: 24,
      confidenceScore: 92
    },
    {
      id: 'M1002',
      name: 'Street Harassment Rate',
      category: 'Harassment Level',
      status: 'Active',
      description: 'Frequency of reported street harassment incidents',
      dataSourceCount: 3,
      lastUpdated: '2025-04-28',
      version: '1.8',
      usedInCities: 18,
      confidenceScore: 84
    },
    {
      id: 'M1003',
      name: 'Public Transit Safety Score',
      category: 'Transportation Safety',
      status: 'Active',
      description: 'Safety rating for public transportation systems',
      dataSourceCount: 5,
      lastUpdated: '2025-05-10',
      version: '2.1',
      usedInCities: 16,
      confidenceScore: 88
    },
    {
      id: 'M1004',
      name: 'Night Safety Index',
      category: 'Overall Safety',
      status: 'Draft',
      description: 'Safety assessment specific to evening and night hours',
      dataSourceCount: 6,
      lastUpdated: '2025-05-12',
      version: '0.9',
      usedInCities: 0,
      confidenceScore: 76
    },
    {
      id: 'M1005',
      name: 'Digital Safety Score',
      category: 'Digital Safety',
      status: 'Active',
      description: 'Assessment of digital privacy and security in public spaces',
      dataSourceCount: 4,
      lastUpdated: '2025-04-15',
      version: '1.2',
      usedInCities: 12,
      confidenceScore: 81
    },
    {
      id: 'M1006',
      name: 'Medical Services Accessibility',
      category: 'Health & Medical',
      status: 'Active',
      description: 'Measure of accessibility to emergency medical services',
      dataSourceCount: 6,
      lastUpdated: '2025-05-05',
      version: '2.0',
      usedInCities: 20,
      confidenceScore: 94
    },
    {
      id: 'M1007',
      name: 'Petty Crime Index',
      category: 'Petty Crime',
      status: 'Deprecated',
      description: 'Former index for minor property crimes',
      dataSourceCount: 2,
      lastUpdated: '2025-03-01',
      version: '1.5',
      usedInCities: 8,
      confidenceScore: 68
    }
  ]);

  // Handler functions
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
  };

  // Get filtered metrics based on search query and active category
  const filteredMetrics = metrics.filter(metric => {
    // Apply search filter
    if (searchQuery && !metric.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }

    // Apply category filter
    if (activeCategory !== 'all' && metric.category !== activeCategory) {
      return false;
    }

    return true;
  });

  // Get counts for status summary
  const activeCount = metrics.filter(m => m.status === 'Active').length;
  const draftCount = metrics.filter(m => m.status === 'Draft').length;
  const deprecatedCount = metrics.filter(m => m.status === 'Deprecated').length;

  return (
    <div className="h-full flex flex-col">
      <MetricHeader 
        activeMetricsCount={activeCount}
        onSearch={handleSearchChange}
        onViewChange={setView}
      />
      
      <MetricStatusSummary
        activeCount={activeCount}
        draftCount={draftCount}
        deprecatedCount={deprecatedCount}
        onFilterByStatus={() => {}} // To be implemented
      />
      
      <MetricCategoryBar 
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />
      
      <div className="flex-1 overflow-hidden">
        <Tabs defaultValue="list" value={view} onValueChange={(v) => setView(v as 'list' | 'grid')}>
          <div className="px-4 border-b">
            <TabsList>
              <TabsTrigger value="list">List View</TabsTrigger>
              <TabsTrigger value="grid">Card View</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="list" className="h-full m-0 p-0">
            <MetricList metrics={filteredMetrics} />
          </TabsContent>
          
          <TabsContent value="grid" className="h-full m-0 p-0">
            <MetricGrid metrics={filteredMetrics} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
