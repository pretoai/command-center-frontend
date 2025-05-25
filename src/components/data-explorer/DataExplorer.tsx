import React, { useState } from 'react';
import { DataExplorerHeader } from './DataExplorerHeader';
import { QueryBuilder } from './QueryBuilder';
import { DataTable } from './DataTable';
import { DataChart } from './DataChart';
import { DataMap } from './DataMap';
import { FilterPanel } from './FilterPanel';
import { SavedViewsPanel } from './SavedViewsPanel';
import { AdvancedAnalyticsPanel } from './AdvancedAnalyticsPanel';
import { GeospatialAnalysisModal } from './GeospatialAnalysisModal';
import { ScheduledExportsModal } from './ScheduledExportsModal';
import { BulkDataEditModal } from './BulkDataEditModal';
import { AdvancedAnalysisModal } from './AdvancedAnalysisModal';
import { useDataExplorer } from './DataExplorerLogic';

export const DataExplorer = () => {
  const {
    data,
    loading,
    view,
    setView,
    showFilterPanel,
    setShowFilterPanel,
    showSavedViews,
    setShowSavedViews,
    exportData,
    saveView
  } = useDataExplorer();

  // Updated query state to match QueryConfig interface
  const [query, setQuery] = useState({
    selectedMetrics: [],
    selectedCities: [],
    dateRange: { start: '', end: '' },
    aggregationLevel: 'daily',
    additionalFilters: [],
    filters: [],
    groupBy: '',
    orderBy: '',
    limit: 100
  });

  const [showAdvancedAnalytics, setShowAdvancedAnalytics] = useState(false);
  const [showGeospatialAnalysis, setShowGeospatialAnalysis] = useState(false);
  const [showScheduledExports, setShowScheduledExports] = useState(false);
  const [showBulkEdit, setShowBulkEdit] = useState(false);
  const [showAdvancedAnalysis, setShowAdvancedAnalysis] = useState(false);
  const [selectedDataPoints, setSelectedDataPoints] = useState<any[]>([]);

  const handleDataPointSelect = (dataPoints: any[]) => {
    setSelectedDataPoints(dataPoints);
  };

  const handleAdvancedAnalysis = (analysisType: string) => {
    console.log('Running advanced analysis:', analysisType);
    setShowAdvancedAnalysis(true);
  };

  const handleGeospatialAnalysis = () => {
    setShowGeospatialAnalysis(true);
  };

  const handleScheduleExport = () => {
    setShowScheduledExports(true);
  };

  const handleBulkEdit = () => {
    if (selectedDataPoints.length === 0) {
      alert('Please select data points to edit');
      return;
    }
    setShowBulkEdit(true);
  };

  const updateQuery = (updates: any) => {
    setQuery(prev => ({ ...prev, ...updates }));
  };

  const loadView = (viewName: string) => {
    console.log('Loading view:', viewName);
  };

  const renderDataView = () => {
    switch (view) {
      case 'table':
        return (
          <DataTable
            data={data}
            loading={loading}
          />
        );
      case 'chart':
        return (
          <DataChart
            data={data}
            loading={loading}
          />
        );
      case 'map':
        return (
          <DataMap
            data={data}
            loading={loading}
          />
        );
      default:
        return (
          <DataTable
            data={data}
            loading={loading}
          />
        );
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <DataExplorerHeader
        onExport={exportData}
        onSaveView={() => setShowSavedViews(true)}
        onShowFilter={() => setShowFilterPanel(true)}
        onAdvancedAnalysis={handleAdvancedAnalysis}
        onGeospatialAnalysis={handleGeospatialAnalysis}
        onScheduleExport={handleScheduleExport}
        onBulkEdit={handleBulkEdit}
        selectedCount={selectedDataPoints.length}
      />

      <div className="flex gap-6 flex-1">
        <div className="flex-1">
          <div className="space-y-4">
            <QueryBuilder 
              config={query}
              onConfigChange={updateQuery}
              onExecute={() => console.log('Executing query:', query)}
              loading={loading}
            />
            
            {renderDataView()}
          </div>
        </div>

        {showFilterPanel && (
          <div className="w-80">
            <FilterPanel
              onClose={() => setShowFilterPanel(false)}
            />
          </div>
        )}

        {showSavedViews && (
          <div className="w-80">
            <SavedViewsPanel
              onClose={() => setShowSavedViews(false)}
              onLoadView={loadView}
            />
          </div>
        )}
      </div>

      <AdvancedAnalyticsPanel
        isOpen={showAdvancedAnalytics}
        onClose={() => setShowAdvancedAnalytics(false)}
        data={data}
      />

      <GeospatialAnalysisModal
        open={showGeospatialAnalysis}
        onOpenChange={setShowGeospatialAnalysis}
        data={data}
      />

      <ScheduledExportsModal
        open={showScheduledExports}
        onOpenChange={setShowScheduledExports}
        currentQuery={query}
      />

      <BulkDataEditModal
        open={showBulkEdit}
        onOpenChange={setShowBulkEdit}
        selectedData={selectedDataPoints}
        onDataUpdated={(updatedData) => {
          console.log('Data updated:', updatedData);
          setShowBulkEdit(false);
          setSelectedDataPoints([]);
        }}
      />

      <AdvancedAnalysisModal
        open={showAdvancedAnalysis}
        onOpenChange={setShowAdvancedAnalysis}
        data={selectedDataPoints.length > 0 ? selectedDataPoints : data}
      />
    </div>
  );
};
