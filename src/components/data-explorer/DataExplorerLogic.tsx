
import { useState } from 'react';
import { toast } from "sonner";

export interface QueryConfig {
  selectedMetrics: string[];
  selectedCities: string[];
  dateRange: {
    start: string;
    end: string;
  };
  aggregationLevel: 'raw' | 'neighborhood' | 'city' | 'regional';
  additionalFilters: any[];
}

export interface DataPoint {
  id: string;
  metric: string;
  city: string;
  value: number;
  timestamp: string;
  latitude: number;
  longitude: number;
  source: string;
  verified: boolean;
}

export const useDataExplorer = () => {
  const [view, setView] = useState<'table' | 'chart' | 'map'>('table');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [showSavedViews, setShowSavedViews] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [queryConfig, setQueryConfig] = useState<QueryConfig>({
    selectedMetrics: [],
    selectedCities: [],
    dateRange: {
      start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      end: new Date().toISOString().split('T')[0]
    },
    aggregationLevel: 'city',
    additionalFilters: []
  });
  
  // Mock data
  const [data, setData] = useState<DataPoint[]>([
    {
      id: '1',
      metric: 'Overall Safety Index',
      city: 'New York',
      value: 78.5,
      timestamp: '2025-05-15T10:00:00Z',
      latitude: 40.712776,
      longitude: -74.005974,
      source: 'City Open Data Portal',
      verified: true
    },
    {
      id: '2',
      metric: 'Street Harassment Rate',
      city: 'New York',
      value: 23.2,
      timestamp: '2025-05-15T10:00:00Z',
      latitude: 40.712776,
      longitude: -74.005974,
      source: 'City Open Data Portal',
      verified: true
    },
    {
      id: '3',
      metric: 'Overall Safety Index',
      city: 'London',
      value: 82.1,
      timestamp: '2025-05-15T10:00:00Z',
      latitude: 51.507351,
      longitude: -0.127758,
      source: 'Police Data API',
      verified: true
    },
    {
      id: '4',
      metric: 'Traffic Accidents',
      city: 'London',
      value: 156,
      timestamp: '2025-05-15T10:00:00Z',
      latitude: 51.507351,
      longitude: -0.127758,
      source: 'Traffic Authority',
      verified: false
    },
    {
      id: '5',
      metric: 'Overall Safety Index',
      city: 'Tokyo',
      value: 89.3,
      timestamp: '2025-05-15T10:00:00Z',
      latitude: 35.652832,
      longitude: 139.839478,
      source: 'Municipal Database',
      verified: true
    }
  ]);

  const updateQueryConfig = (updates: Partial<QueryConfig>) => {
    setQueryConfig(prev => ({ ...prev, ...updates }));
  };

  const executeQuery = async () => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // Filter mock data based on query config
      let filteredData = [...data];
      
      if (queryConfig.selectedMetrics.length > 0) {
        filteredData = filteredData.filter(d => 
          queryConfig.selectedMetrics.includes(d.metric)
        );
      }
      
      if (queryConfig.selectedCities.length > 0) {
        filteredData = filteredData.filter(d => 
          queryConfig.selectedCities.includes(d.city)
        );
      }
      
      setData(filteredData);
      setLoading(false);
      
      toast.success("Query executed successfully", {
        description: `Found ${filteredData.length} data points`
      });
    }, 1000);
  };

  const exportData = (format: string) => {
    toast.success(`Exporting data as ${format}`, {
      description: "Download will start shortly"
    });
  };

  const saveView = (name: string) => {
    toast.success(`View "${name}" saved successfully`);
  };

  return {
    view,
    setView,
    showFilterPanel,
    setShowFilterPanel,
    showSavedViews,
    setShowSavedViews,
    queryConfig,
    updateQueryConfig,
    data,
    loading,
    executeQuery,
    exportData,
    saveView
  };
};
