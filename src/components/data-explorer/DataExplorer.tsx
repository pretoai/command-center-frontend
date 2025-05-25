import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Plus, 
  Download, 
  RefreshCw, 
  Table, 
  BarChart3, 
  Map,
  Filter,
  Play,
  Calculator,
  Edit,
  MapPin,
  Clock
} from "lucide-react";
import { DataExplorerHeader } from './DataExplorerHeader';
import { QueryBuilder } from './QueryBuilder';
import { FilterPanel } from './FilterPanel';
import { DataTable } from './DataTable';
import { DataChart } from './DataChart';
import { DataMap } from './DataMap';
import { SavedViewsPanel } from './SavedViewsPanel';
import { AdvancedAnalysisModal } from './AdvancedAnalysisModal';
import { BulkDataEditModal } from './BulkDataEditModal';
import { AdvancedAnalyticsPanel } from './AdvancedAnalyticsPanel';
import { GeospatialAnalysisModal } from './GeospatialAnalysisModal';
import { ScheduledExportsModal } from './ScheduledExportsModal';
import { useDataExplorer } from './DataExplorerLogic';

export const DataExplorer: React.FC = () => {
  const {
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
  } = useDataExplorer();

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);
  const [showBulkEditModal, setShowBulkEditModal] = useState(false);
  
  // New modal states for advanced features
  const [showAdvancedAnalytics, setShowAdvancedAnalytics] = useState(false);
  const [showGeospatialAnalysis, setShowGeospatialAnalysis] = useState(false);
  const [showScheduledExports, setShowScheduledExports] = useState(false);

  const selectedData = data.filter(d => selectedRows.includes(d.id));

  return (
    <div className="h-full flex flex-col">
      <DataExplorerHeader 
        onRefresh={executeQuery}
        onExport={exportData}
        onSaveView={saveView}
        lastUpdated="2 minutes ago"
      />
      
      <div className="p-6 border-b">
        <QueryBuilder 
          config={queryConfig}
          onConfigChange={updateQueryConfig}
          onExecute={executeQuery}
          loading={loading}
        />
      </div>
      
      <div className="flex flex-1 overflow-hidden">
        {showFilterPanel && (
          <FilterPanel 
            className="w-80 border-r"
            onClose={() => setShowFilterPanel(false)}
          />
        )}
        
        <div className="flex-1 overflow-hidden">
          <Tabs value={view} onValueChange={(v) => setView(v as 'table' | 'chart' | 'map')}>
            <div className="px-4 py-2 border-b flex justify-between items-center">
              <TabsList>
                <TabsTrigger value="table">
                  <Table className="h-4 w-4 mr-2" />
                  Table View
                </TabsTrigger>
                <TabsTrigger value="chart">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Chart View
                </TabsTrigger>
                <TabsTrigger value="map">
                  <Map className="h-4 w-4 mr-2" />
                  Map View
                </TabsTrigger>
              </TabsList>
              
              <div className="flex items-center space-x-2">
                {selectedRows.length > 0 && (
                  <>
                    <Badge variant="secondary">{selectedRows.length} selected</Badge>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setShowBulkEditModal(true)}
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Bulk Edit
                    </Button>
                  </>
                )}
                
                {/* Advanced Analysis Tools */}
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowAdvancedAnalytics(true)}
                  disabled={data.length === 0}
                >
                  <Calculator className="h-4 w-4 mr-2" />
                  Advanced Analytics
                </Button>
                
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowGeospatialAnalysis(true)}
                  disabled={data.length === 0}
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Geospatial Analysis
                </Button>
                
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowScheduledExports(true)}
                >
                  <Clock className="h-4 w-4 mr-2" />
                  Scheduled Exports
                </Button>
                
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowFilterPanel(!showFilterPanel)}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  {showFilterPanel ? 'Hide Filters' : 'Show Filters'}
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowSavedViews(!showSavedViews)}
                >
                  Saved Views
                </Button>
              </div>
            </div>
            
            <TabsContent value="table" className="flex-1 p-0">
              <DataTable 
                data={data} 
                loading={loading}
                selectedRows={selectedRows}
                onRowSelectionChange={setSelectedRows}
              />
            </TabsContent>
            
            <TabsContent value="chart" className="flex-1 p-0">
              <DataChart data={data} loading={loading} />
            </TabsContent>
            
            <TabsContent value="map" className="flex-1 p-0">
              <DataMap data={data} loading={loading} />
            </TabsContent>
          </Tabs>
        </div>
        
        {showSavedViews && (
          <SavedViewsPanel 
            className="w-64 border-l"
            onClose={() => setShowSavedViews(false)}
          />
        )}
      </div>

      {/* Existing Modals */}
      <AdvancedAnalysisModal
        open={showAnalysisModal}
        onOpenChange={setShowAnalysisModal}
        data={data}
      />

      <BulkDataEditModal
        open={showBulkEditModal}
        onOpenChange={setShowBulkEditModal}
        selectedRecords={selectedData}
      />

      {/* New Advanced Feature Modals */}
      <AdvancedAnalyticsPanel
        open={showAdvancedAnalytics}
        onOpenChange={setShowAdvancedAnalytics}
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
      />
    </div>
  );
};
