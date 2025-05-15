
import React, { useState } from 'react';
import DashboardLayout from "@/components/layout/DashboardLayout";
import DataSourcesHeader from "@/components/data-sources/DataSourcesHeader";
import DataSourcesList from "@/components/data-sources/DataSourcesList";
import DataSourcesGrid from "@/components/data-sources/DataSourcesGrid";
import DataSourceTypeFilter from "@/components/data-sources/DataSourceTypeFilter";
import StatusSummaryBar from "@/components/data-sources/StatusSummaryBar";
import { AddSourceDialog } from "@/components/data-sources/AddSourceDialog";
import { useToast } from "@/components/ui/use-toast";

export type SourceType = 'api' | 'web-scraper' | 'social-listener' | 'partner-feed' | 'manual-input';
export type SourceStatus = 'active' | 'paused' | 'error';

export interface DataSource {
  id: string;
  name: string;
  type: SourceType;
  status: SourceStatus;
  categories: string[];
  healthScore: number;
  lastCollection: string;
  description?: string;
  url?: string;
  apiKey?: string;
}

const DataSourcesPage = () => {
  const { toast } = useToast();
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [activeTab, setActiveTab] = useState<string>('all');
  const [isAddSourceOpen, setIsAddSourceOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock data for data sources
  const [dataSources, setDataSources] = useState<DataSource[]>([
    {
      id: '1',
      name: 'City Police API',
      type: 'api',
      status: 'active',
      categories: ['crime', 'emergencies'],
      healthScore: 98,
      lastCollection: '2025-05-14T08:30:00.000Z'
    },
    {
      id: '2',
      name: 'Traffic Monitoring System',
      type: 'api',
      status: 'active',
      categories: ['traffic', 'infrastructure'],
      healthScore: 95,
      lastCollection: '2025-05-14T09:15:00.000Z'
    },
    {
      id: '3',
      name: 'Public Transport Feed',
      type: 'partner-feed',
      status: 'active',
      categories: ['transportation'],
      healthScore: 100,
      lastCollection: '2025-05-14T10:00:00.000Z'
    },
    {
      id: '4',
      name: 'Social Media Sentiment Tracker',
      type: 'social-listener',
      status: 'paused',
      categories: ['public-perception', 'events'],
      healthScore: 82,
      lastCollection: '2025-05-13T18:20:00.000Z'
    },
    {
      id: '5',
      name: 'Weather Events Scraper',
      type: 'web-scraper',
      status: 'error',
      categories: ['weather', 'natural-disasters'],
      healthScore: 45,
      lastCollection: '2025-05-10T14:30:00.000Z'
    },
    {
      id: '6',
      name: 'Manual Safety Reports',
      type: 'manual-input',
      status: 'active',
      categories: ['incidents', 'safety-checks'],
      healthScore: 89,
      lastCollection: '2025-05-13T11:45:00.000Z'
    },
    {
      id: '7',
      name: 'Emergency Services API',
      type: 'api',
      status: 'active',
      categories: ['emergencies', 'health'],
      healthScore: 97,
      lastCollection: '2025-05-14T07:00:00.000Z'
    },
    {
      id: '8',
      name: 'Community Feedback Portal',
      type: 'web-scraper',
      status: 'active',
      categories: ['public-perception', 'community'],
      healthScore: 91,
      lastCollection: '2025-05-14T05:15:00.000Z'
    }
  ]);

  // Filter sources based on active tab and search query
  const filteredSources = dataSources.filter(source => {
    const matchesTab = activeTab === 'all' || source.type === activeTab;
    const matchesSearch = source.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  // Status counts for summary bar
  const statusCounts = {
    healthy: dataSources.filter(s => s.status === 'active' && s.healthScore >= 90).length,
    degraded: dataSources.filter(s => s.status === 'active' && s.healthScore < 90).length,
    failed: dataSources.filter(s => s.status === 'error').length,
    paused: dataSources.filter(s => s.status === 'paused').length
  };

  const handleAddSource = (newSource: Partial<DataSource>) => {
    const source: DataSource = {
      id: Date.now().toString(),
      name: newSource.name || 'New Source',
      type: newSource.type || 'api',
      status: 'active',
      categories: newSource.categories || [],
      healthScore: 100,
      lastCollection: new Date().toISOString(),
      description: newSource.description,
      url: newSource.url,
      apiKey: newSource.apiKey
    };
    
    setDataSources([...dataSources, source]);
    setIsAddSourceOpen(false);
    toast({
      title: "Source Created",
      description: `${source.name} has been successfully created.`
    });
  };

  const handleDeleteSource = (id: string) => {
    setDataSources(dataSources.filter(source => source.id !== id));
    toast({
      title: "Source Deleted",
      description: "The data source has been removed."
    });
  };

  const handleRunNow = (id: string) => {
    toast({
      title: "Collection Started",
      description: "Data collection has been initiated for the selected source.",
    });
  };

  const handleToggleStatus = (id: string) => {
    setDataSources(dataSources.map(source => 
      source.id === id 
        ? { 
            ...source, 
            status: source.status === 'paused' ? 'active' : 'paused' 
          }
        : source
    ));
    
    const source = dataSources.find(s => s.id === id);
    const newStatus = source?.status === 'paused' ? 'active' : 'paused';
    
    toast({
      title: `Source ${newStatus === 'active' ? 'Activated' : 'Paused'}`,
      description: `${source?.name} has been ${newStatus === 'active' ? 'activated' : 'paused'}.`
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <DataSourcesHeader 
          sourceCount={dataSources.length}
          viewMode={viewMode}
          setViewMode={setViewMode}
          onAddSource={() => setIsAddSourceOpen(true)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        
        <DataSourceTypeFilter 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        
        <StatusSummaryBar 
          statusCounts={statusCounts}
        />
        
        {viewMode === 'list' ? (
          <DataSourcesList 
            sources={filteredSources}
            onDeleteSource={handleDeleteSource}
            onRunNow={handleRunNow}
            onToggleStatus={handleToggleStatus}
          />
        ) : (
          <DataSourcesGrid 
            sources={filteredSources}
            onDeleteSource={handleDeleteSource}
            onRunNow={handleRunNow}
            onToggleStatus={handleToggleStatus}
          />
        )}
      </div>
      
      <AddSourceDialog 
        open={isAddSourceOpen}
        onOpenChange={setIsAddSourceOpen}
        onSubmit={handleAddSource}
      />
    </DashboardLayout>
  );
};

export default DataSourcesPage;
