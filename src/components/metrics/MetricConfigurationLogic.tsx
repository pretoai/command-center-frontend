
import { useState } from 'react';
import { toast } from "sonner";
import { Metric } from '@/types/metric';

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
      status: 'active',
      description: 'Comprehensive measure of overall safety in an area',
      dataSourceCount: 8,
      lastUpdated: '2025-05-01',
      version: '2.3',
      usedInCities: 24,
      confidenceScore: 92,
      dataType: 'number',
      validationRules: [],
      sources: ['Police API', 'City Portal', 'Emergency Services'],
      createdAt: '2025-01-01',
      updatedAt: '2025-05-01',
      createdBy: 'System Admin',
      tags: ['safety', 'index', 'primary'],
      priority: 'high',
      isSystem: true,
      formula: 'weighted_average(crime_rate, harassment_rate, emergency_response)'
    },
    {
      id: 'M1002',
      name: 'Street Harassment Rate',
      category: 'Harassment Level',
      status: 'active',
      description: 'Frequency of reported street harassment incidents',
      dataSourceCount: 3,
      lastUpdated: '2025-04-28',
      version: '1.8',
      usedInCities: 18,
      confidenceScore: 84,
      dataType: 'percentage',
      validationRules: [],
      sources: ['Police Reports', 'Survey Data', 'Anonymous Tips'],
      createdAt: '2025-01-15',
      updatedAt: '2025-04-28',
      createdBy: 'Safety Team',
      tags: ['harassment', 'reports', 'incidents'],
      priority: 'high',
      isSystem: false
    },
    {
      id: 'M1003',
      name: 'Public Transit Safety Score',
      category: 'Transportation Safety',
      status: 'active',
      description: 'Safety rating for public transportation systems',
      dataSourceCount: 5,
      lastUpdated: '2025-05-10',
      version: '2.1',
      usedInCities: 16,
      confidenceScore: 88,
      dataType: 'number',
      validationRules: [],
      sources: ['Transit Authority', 'Security Reports', 'User Feedback'],
      createdAt: '2025-02-01',
      updatedAt: '2025-05-10',
      createdBy: 'Transport Team',
      tags: ['transit', 'transportation', 'safety'],
      priority: 'medium',
      isSystem: false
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
            ? { ...metric, status: status as 'active' | 'inactive' | 'configuring' }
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
  const activeCount = metrics.filter(m => m.status === 'active').length;
  const draftCount = metrics.filter(m => m.status === 'configuring').length;
  const deprecatedCount = metrics.filter(m => m.status === 'inactive').length;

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
