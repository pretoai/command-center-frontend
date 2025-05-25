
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
    currentView,
    setCurrentView,
    query,
    updateQuery,
    exportData,
    savedViews,
    saveCurrentView,
    loadView
  } = useDataExplorer();

  const [showFilters, setShowFilters] = useState(false);
  const [showSavedViews, setShowSavedViews] = useState(false);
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

  const renderDataView = () => {
    switch (currentView) {
      case 'table':
        return (
          <DataTable
            data={data}
            loading={loading}
            onDataPointSelect={handleDataPointSelect}
          />
        );
      case 'chart':
        return (
          <DataChart
            data={data}
            loading={loading}
            query={query}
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
            onDataPointSelect={handleDataPointSelect}
          />
        );
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <DataExplorerHeader
        currentView={currentView}
        onViewChange={setCurrentView}
        onExport={exportData}
        onSaveView={() => setShowSavedViews(true)}
        onShowFilters={() => setShowFilters(true)}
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
              query={query}
              onQueryChange={updateQuery}
            />
            
            {renderDataView()}
          </div>
        </div>

        {showFilters && (
          <div className="w-80">
            <FilterPanel
              onClose={() => setShowFilters(false)}
              onFiltersChange={(filters) => {
                updateQuery({ ...query, filters });
              }}
            />
          </div>
        )}

        {showSavedViews && (
          <div className="w-80">
            <SavedViewsPanel
              views={savedViews}
              onClose={() => setShowSavedViews(false)}
              onLoadView={loadView}
              onSaveView={saveCurrentView}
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
        isOpen={showGeospatialAnalysis}
        onClose={() => setShowGeospatialAnalysis(false)}
        data={data}
      />

      <ScheduledExportsModal
        isOpen={showScheduledExports}
        onClose={() => setShowScheduledExports(false)}
        currentQuery={query}
      />

      <BulkDataEditModal
        isOpen={showBulkEdit}
        onClose={() => setShowBulkEdit(false)}
        selectedData={selectedDataPoints}
        onDataUpdated={(updatedData) => {
          console.log('Data updated:', updatedData);
          setShowBulkEdit(false);
          setSelectedDataPoints([]);
        }}
      />

      <AdvancedAnalysisModal
        isOpen={showAdvancedAnalysis}
        onClose={() => setShowAdvancedAnalysis(false)}
        data={selectedDataPoints.length > 0 ? selectedDataPoints : data}
      />
    </div>
  );
};
