
import { useState } from 'react';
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

export const useMetricConfiguration = () => {
  const [view, setView] = useState<'list' | 'grid'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeStatusFilter, setActiveStatusFilter] = useState<string | null>(null);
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

  return {
    // State
    view,
    setView,
    searchQuery,
    activeCategory,
    activeStatusFilter,
    selectedMetricIds,
    metrics,
    filteredMetrics,
    activeCount,
    draftCount,
    deprecatedCount,
    
    // Modal states
    createMetricOpen,
    setCreateMetricOpen,
    detailViewMetric,
    setDetailViewMetric,
    editMetricDrawer,
    setEditMetricDrawer,
    testingMetric,
    setTestingMetric,
    exportOpen,
    setExportOpen,
    batchActionsOpen,
    setBatchActionsOpen,
    
    // Handlers
    handleSearchChange,
    handleCategoryChange,
    handleStatusFilter,
    handleCreateMetric,
    handleEditMetric,
    handleMetricSelection,
    handleSelectAllMetrics,
    handleBatchAction
  };
};
