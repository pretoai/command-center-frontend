import React, { useState } from 'react';
import { MetricList } from './MetricList';
import { MetricGrid } from './MetricGrid';
import { Metric } from "@/types/metric";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Search, List, Grid } from "lucide-react";

// Mock data for metrics
const mockMetrics: Metric[] = [
  {
    id: '1',
    name: 'Overall Safety Index',
    description: 'A comprehensive measure of city safety',
    category: 'overall-safety',
    status: 'active',
    dataSources: ['City Police API', 'Traffic Monitoring System'],
    confidenceScore: 89,
    usedInCities: 15,
    lastUpdated: '2024-05-15T14:30:00Z'
  },
  {
    id: '2',
    name: 'Street Harassment Rate',
    description: 'Incidents of harassment reported per capita',
    category: 'harassment',
    status: 'draft',
    dataSources: ['Social Media Sentiment Tracker', 'Manual Safety Reports'],
    confidenceScore: 76,
    usedInCities: 8,
    lastUpdated: '2024-05-14T22:00:00Z'
  },
  {
    id: '3',
    name: 'Petty Crime Incidents',
    description: 'Number of reported petty crime incidents',
    category: 'petty-crime',
    status: 'deprecated',
    dataSources: ['City Police API'],
    confidenceScore: 94,
    usedInCities: 22,
    lastUpdated: '2024-05-10T09:45:00Z'
  },
  {
    id: '4',
    name: 'Public Transportation Safety',
    description: 'Safety incidents on public transit systems',
    category: 'transportation',
    status: 'active',
    dataSources: ['Public Transport Feed', 'Emergency Services API'],
    confidenceScore: 67,
    usedInCities: 10,
    lastUpdated: '2024-05-15T06:15:00Z'
  },
  {
    id: '5',
    name: 'Health and Medical Emergencies',
    description: 'Response times for health-related emergencies',
    category: 'health-medical',
    status: 'active',
    dataSources: ['Emergency Services API'],
    confidenceScore: 82,
    usedInCities: 18,
    lastUpdated: '2024-05-15T18:00:00Z'
  },
  {
    id: '6',
    name: 'Digital Safety Index',
    description: 'Measures of digital security and privacy',
    category: 'digital-safety',
    status: 'draft',
    dataSources: ['Community Feedback Portal'],
    confidenceScore: 55,
    usedInCities: 5,
    lastUpdated: '2024-05-12T12:30:00Z'
  },
  {
    id: '7',
    name: 'Cultural Safety Perception',
    description: 'Perception of safety in cultural spaces',
    category: 'cultural-safety',
    status: 'active',
    dataSources: ['Social Media Sentiment Tracker', 'Community Feedback Portal'],
    confidenceScore: 70,
    usedInCities: 12,
    lastUpdated: '2024-05-14T03:00:00Z'
  }
];

export const MetricConfiguration = () => {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [metrics, setMetrics] = useState<Metric[]>(mockMetrics);
  const [selectedMetricIds, setSelectedMetricIds] = useState<string[]>([]);
  const [showDetails, setShowDetails] = useState<string | null>(null);
  const [showEdit, setShowEdit] = useState<string | null>(null);
  const [showTest, setShowTest] = useState<string | null>(null);
  const [showAlgorithmConfig, setShowAlgorithmConfig] = useState<string | null>(null);
  const [showVersionComparison, setShowVersionComparison] = useState<string | null>(null);
  const [showDependencies, setShowDependencies] = useState<string | null>(null);

  const filteredMetrics = metrics.filter(metric =>
    metric.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    metric.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    metric.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleViewDetails = (metric: Metric) => {
    setShowDetails(metric.id);
  };

  const handleEditMetric = (metric: Metric) => {
    setShowEdit(metric.id);
  };

  const handleTestMetric = (metric: Metric) => {
    setShowTest(metric.id);
  };

  const handleMetricSelect = (metricId: string, isSelected: boolean) => {
    setSelectedMetricIds(prev =>
      isSelected
        ? [...prev, metricId]
        : prev.filter(id => id !== metricId)
    );
  };

  const handleSelectAll = (isSelected: boolean) => {
    setSelectedMetricIds(isSelected ? metrics.map(metric => metric.id) : []);
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Metric Configuration</h1>
          <p className="text-muted-foreground">
            Manage and configure safety metrics
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search metrics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as 'list' | 'grid')}>
            <TabsList>
              <TabsTrigger value="list" className="flex items-center gap-2">
                <List className="h-4 w-4" />
                List
              </TabsTrigger>
              <TabsTrigger value="grid" className="flex items-center gap-2">
                <Grid className="h-4 w-4" />
                Grid
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Metric
          </Button>
          {selectedMetricIds.length > 0 && (
            <Badge variant="secondary">
              {selectedMetricIds.length} Selected
            </Badge>
          )}
        </div>
      </div>

      <div className="space-y-6">
        {viewMode === 'list' ? (
          <MetricList
            metrics={filteredMetrics}
            onViewDetails={handleViewDetails}
            onEditMetric={handleEditMetric}
            onTestMetric={handleTestMetric}
            selectedIds={selectedMetricIds}
            onSelectMetric={handleMetricSelect}
            onSelectAll={handleSelectAll}
          />
        ) : (
          <MetricGrid
            metrics={filteredMetrics}
            onViewDetails={handleViewDetails}
            onEditMetric={handleEditMetric}
            onTestMetric={handleTestMetric}
          />
        )}
      </div>

      {/* Modals */}
      {/* Implement modals for details, edit, test, algorithm config, version comparison, and dependencies */}
    </div>
  );
};
