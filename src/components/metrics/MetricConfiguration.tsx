
import React, { useState } from 'react';
import { MetricHeader } from './MetricHeader';
import { MetricList } from './MetricList';
import { MetricGrid } from './MetricGrid';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MetricCategoryBar } from './MetricCategoryBar';
import { MetricStatusSummary } from './MetricStatusSummary';
import { CreateMetricWizard } from './CreateMetricWizard';
import { EditMetricDrawer } from './EditMetricDrawer';
import { MetricDetailView } from './MetricDetailView';
import { MetricTestingInterface } from './MetricTestingInterface';
import { ExportMetricModal } from './ExportMetricModal';
import { BatchActionsModal } from './BatchActionsModal';
import { toast } from "sonner";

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
  const [activeStatusFilter, setActiveStatusFilter] = useState<string | null>(null);
  
  // Selected metrics for batch actions
  const [selectedMetricIds, setSelectedMetricIds] = useState<string[]>([]);
  
  // Modal states
  const [createMetricOpen, setCreateMetricOpen] = useState(false);
  const [detailViewMetric, setDetailViewMetric] = useState<Metric | null>(null);
  const [editMetricDrawer, setEditMetricDrawer] = useState<Metric | null>(null);
  const [testingMetric, setTestingMetric] = useState<Metric | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [batchActionsOpen, setBatchActionsOpen] = useState(false);
  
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

  const handleStatusFilter = (status: string | null) => {
    setActiveStatusFilter(status);
  };

  const handleCreateMetric = (metric: Metric) => {
    setMetrics(prev => [metric, ...prev]);
  };

  const handleEditMetric = (updatedMetric: Metric) => {
    setMetrics(prev => 
      prev.map(metric => 
        metric.id === updatedMetric.id ? updatedMetric : metric
      )
    );
  };

  const handleMetricSelection = (metricId: string, isSelected: boolean) => {
    if (isSelected) {
      setSelectedMetricIds(prev => [...prev, metricId]);
    } else {
      setSelectedMetricIds(prev => prev.filter(id => id !== metricId));
    }
  };

  const handleSelectAllMetrics = (isSelected: boolean) => {
    if (isSelected) {
      const allIds = filteredMetrics.map(m => m.id);
      setSelectedMetricIds(allIds);
    } else {
      setSelectedMetricIds([]);
    }
  };

  const handleBatchAction = (action: string, status: string) => {
    if (action === "status") {
      setMetrics(prev => 
        prev.map(metric => 
          selectedMetricIds.includes(metric.id) 
            ? { ...metric, status: status as 'Active' | 'Draft' | 'Deprecated' }
            : metric
        )
      );
    } else if (action === "delete") {
      setMetrics(prev => prev.filter(metric => !selectedMetricIds.includes(metric.id)));
      setSelectedMetricIds([]);
      toast.success(`${selectedMetricIds.length} metrics deleted`);
    } else if (action === "export") {
      setExportOpen(true);
    }
  };

  // Get filtered metrics based on search query, active category and status filter
  const filteredMetrics = metrics.filter(metric => {
    // Apply search filter
    if (searchQuery && !metric.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }

    // Apply category filter
    if (activeCategory !== 'all' && metric.category !== activeCategory) {
      return false;
    }

    // Apply status filter
    if (activeStatusFilter && metric.status !== activeStatusFilter) {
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
        onCreateMetric={() => setCreateMetricOpen(true)}
        onExport={() => setExportOpen(true)}
        onImport={() => toast.info("Import feature coming soon")}
        selectedCount={selectedMetricIds.length}
        onBatchActions={() => setBatchActionsOpen(true)}
      />
      
      <MetricStatusSummary
        activeCount={activeCount}
        draftCount={draftCount}
        deprecatedCount={deprecatedCount}
        onFilterByStatus={handleStatusFilter}
        activeFilter={activeStatusFilter}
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
            <MetricList 
              metrics={filteredMetrics} 
              onViewDetails={(metric) => setDetailViewMetric(metric)}
              onEditMetric={(metric) => setEditMetricDrawer(metric)}
              onTestMetric={(metric) => setTestingMetric(metric)}
              selectedIds={selectedMetricIds}
              onSelectMetric={handleMetricSelection}
              onSelectAll={handleSelectAllMetrics}
            />
          </TabsContent>
          
          <TabsContent value="grid" className="h-full m-0 p-0">
            <MetricGrid 
              metrics={filteredMetrics} 
              onViewDetails={(metric) => setDetailViewMetric(metric)}
              onEditMetric={(metric) => setEditMetricDrawer(metric)}
              onTestMetric={(metric) => setTestingMetric(metric)}
            />
          </TabsContent>
        </Tabs>
      </div>
      
      <CreateMetricWizard 
        open={createMetricOpen}
        onOpenChange={setCreateMetricOpen}
        onMetricCreated={handleCreateMetric}
      />
      
      <MetricDetailView
        metric={detailViewMetric}
        open={!!detailViewMetric}
        onOpenChange={(open) => {
          if (!open) setDetailViewMetric(null);
        }}
        onEditMetric={(metric) => {
          setDetailViewMetric(null);
          setEditMetricDrawer(metric);
        }}
      />
      
      <EditMetricDrawer
        metric={editMetricDrawer}
        open={!!editMetricDrawer}
        onOpenChange={(open) => {
          if (!open) setEditMetricDrawer(null);
        }}
        onMetricUpdated={handleEditMetric}
      />
      
      <MetricTestingInterface
        metric={testingMetric}
        open={!!testingMetric}
        onOpenChange={(open) => {
          if (!open) setTestingMetric(null);
        }}
      />
      
      <ExportMetricModal
        metrics={metrics}
        selectedMetricIds={selectedMetricIds}
        open={exportOpen}
        onOpenChange={setExportOpen}
      />
      
      <BatchActionsModal
        metrics={metrics}
        selectedMetricIds={selectedMetricIds}
        open={batchActionsOpen}
        onOpenChange={setBatchActionsOpen}
        onBatchAction={handleBatchAction}
      />
    </div>
  );
};
