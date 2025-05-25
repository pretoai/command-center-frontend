import React from 'react';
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
import { AlgorithmConfigurationModal } from './AlgorithmConfigurationModal';
import { MetricVersionComparison } from './MetricVersionComparison';
import { MetricDependencyAnalysis } from './MetricDependencyAnalysis';
import { useMetricConfiguration } from './MetricConfigurationLogic';
import { toast } from "sonner";

export const MetricConfiguration: React.FC = () => {
  const {
    view,
    setView,
    filteredMetrics,
    activeCount,
    draftCount,
    deprecatedCount,
    activeCategory,
    activeStatusFilter,
    selectedMetricIds,
    metrics,
    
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
  } = useMetricConfiguration();

  // New modal states for advanced features
  const [algorithmConfigOpen, setAlgorithmConfigOpen] = React.useState(false);
  const [versionComparisonOpen, setVersionComparisonOpen] = React.useState(false);
  const [dependencyAnalysisOpen, setDependencyAnalysisOpen] = React.useState(false);
  const [selectedMetricForAdvanced, setSelectedMetricForAdvanced] = React.useState<string | null>(null);

  const handleAdvancedFeature = (feature: string, metricId: string) => {
    setSelectedMetricForAdvanced(metricId);
    switch (feature) {
      case 'algorithm':
        setAlgorithmConfigOpen(true);
        break;
      case 'versions':
        setVersionComparisonOpen(true);
        break;
      case 'dependencies':
        setDependencyAnalysisOpen(true);
        break;
    }
  };

  const selectedMetric = selectedMetricForAdvanced ? 
    metrics.find(m => m.id === selectedMetricForAdvanced) : null;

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
              onAdvancedFeature={handleAdvancedFeature}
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
              onAdvancedFeature={handleAdvancedFeature}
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

      {/* New Advanced Feature Modals */}
      {selectedMetric && (
        <>
          <AlgorithmConfigurationModal
            open={algorithmConfigOpen}
            onOpenChange={setAlgorithmConfigOpen}
            metricId={selectedMetric.id}
            metricName={selectedMetric.name}
          />

          <MetricVersionComparison
            open={versionComparisonOpen}
            onOpenChange={setVersionComparisonOpen}
            metricId={selectedMetric.id}
            metricName={selectedMetric.name}
          />

          <MetricDependencyAnalysis
            open={dependencyAnalysisOpen}
            onOpenChange={setDependencyAnalysisOpen}
            metricId={selectedMetric.id}
            metricName={selectedMetric.name}
          />
        </>
      )}
    </div>
  );
};
