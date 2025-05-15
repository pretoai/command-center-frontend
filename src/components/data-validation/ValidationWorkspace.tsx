
import React, { useState } from 'react';
import { ValidationHeader } from './ValidationHeader';
import { ValidationQueue } from './ValidationQueue';
import { ValidationBoard } from './ValidationBoard';
import { DataReviewPanel } from './DataReviewPanel';
import { ValidationMetrics } from './ValidationMetrics';
import { SourceReliabilityModal } from './SourceReliabilityModal';
import { DataImpactModal } from './DataImpactModal';
import { ExpertReviewModal } from './ExpertReviewModal';
import { ValidationFilterDrawer } from './ValidationFilterDrawer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";

export interface ValidationItem {
  id: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  dataType: string;
  location: string;
  source: string;
  detectionTime: string;
  issueType: string;
  assignedTo: string | null;
  status: 'New' | 'In Review' | 'Needs More Data' | 'Validated' | 'Rejected';
  oldValue?: number;
  newValue?: number;
  description: string;
}

interface FilterOptions {
  severity: string[];
  status: string[];
  dataType: string;
  location: string;
  source: string;
  dateRange: {
    from?: Date;
    to?: Date;
  };
  assignee: string;
  changeMagnitude: [number, number];
}

export const ValidationWorkspace = () => {
  const [view, setView] = useState<'list' | 'board'>('list');
  const [selectedItem, setSelectedItem] = useState<ValidationItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showReviewPanel, setShowReviewPanel] = useState(false);
  const [showSourceReliability, setShowSourceReliability] = useState(false);
  const [showDataImpact, setShowDataImpact] = useState(false);
  const [showExpertReview, setShowExpertReview] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    severity: [],
    status: [],
    dataType: '',
    location: '',
    source: '',
    dateRange: {},
    assignee: '',
    changeMagnitude: [0, 100]
  });
  
  // Mock data - in a real app, this would come from an API
  const [validationItems, setValidationItems] = useState<ValidationItem[]>([
    {
      id: 'VAL-1001',
      severity: 'Critical',
      dataType: 'Crime Rate',
      location: 'San Francisco, Downtown',
      source: 'Police Department API',
      detectionTime: '2025-05-14 08:32',
      issueType: 'Anomaly',
      assignedTo: null,
      status: 'New',
      oldValue: 42,
      newValue: 87,
      description: 'Sudden 107% increase in reported incidents'
    },
    {
      id: 'VAL-1002',
      severity: 'High',
      dataType: 'Emergency Response Time',
      location: 'New York, Midtown',
      source: 'Emergency Services Database',
      detectionTime: '2025-05-14 09:15',
      issueType: 'Conflict',
      assignedTo: 'John Smith',
      status: 'In Review',
      oldValue: 8.5,
      newValue: 5.2,
      description: 'Conflicting data sources report different response times'
    },
    {
      id: 'VAL-1003',
      severity: 'Medium',
      dataType: 'Street Lighting',
      location: 'Chicago, North Side',
      source: 'Public Works Department',
      detectionTime: '2025-05-14 07:45',
      issueType: 'Missing Data',
      assignedTo: null,
      status: 'New',
      description: 'Missing coverage data for 3 city blocks'
    },
    {
      id: 'VAL-1004',
      severity: 'Low',
      dataType: 'Traffic Safety',
      location: 'Los Angeles, Hollywood',
      source: 'Transportation Department',
      detectionTime: '2025-05-13 15:20',
      issueType: 'Anomaly',
      assignedTo: 'Jane Doe',
      status: 'Validated',
      oldValue: 89,
      newValue: 76,
      description: 'Safety score decreased but within expected seasonal variation'
    },
    {
      id: 'VAL-1005',
      severity: 'High',
      dataType: 'Crime Rate',
      location: 'Miami, South Beach',
      source: 'Police Department API',
      detectionTime: '2025-05-14 10:03',
      issueType: 'Anomaly',
      assignedTo: null,
      status: 'New',
      oldValue: 32,
      newValue: 64,
      description: 'Significant increase reported without contextual events'
    },
    {
      id: 'VAL-1006',
      severity: 'Medium',
      dataType: 'Public Transit Safety',
      location: 'Seattle, Downtown',
      source: 'Transit Authority',
      detectionTime: '2025-05-13 22:15',
      issueType: 'Conflict',
      assignedTo: 'Robert Johnson',
      status: 'Needs More Data',
      oldValue: 91,
      newValue: 75,
      description: 'Conflicting reports from different monitoring stations'
    }
  ]);

  // Handler functions
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleSelectItem = (item: ValidationItem) => {
    setSelectedItem(item);
    setShowReviewPanel(true);
  };

  const handleCloseReviewPanel = () => {
    setSelectedItem(null);
    setShowReviewPanel(false);
  };

  const handleStatusChange = (itemId: string, newStatus: ValidationItem['status']) => {
    setValidationItems(items => 
      items.map(item => 
        item.id === itemId 
          ? { ...item, status: newStatus } 
          : item
      )
    );
    
    toast({
      title: "Status Updated",
      description: `Item ${itemId} has been moved to ${newStatus}`
    });
  };

  const handleAssign = (itemId: string, assignee: string) => {
    setValidationItems(items => 
      items.map(item => 
        item.id === itemId 
          ? { ...item, assignedTo: assignee } 
          : item
      )
    );
    
    toast({
      title: "Item Assigned",
      description: `Item ${itemId} has been assigned to ${assignee}`
    });
  };

  const handleBatchAction = (action: string, selectedIds: string[]) => {
    // Handle batch actions
    toast({
      title: "Batch Action",
      description: `${action} applied to ${selectedIds.length} items`
    });
  };

  const handleApplyFilters = (newFilters: FilterOptions) => {
    setFilters(newFilters);
    toast({
      title: "Filters Applied",
      description: `Showing ${getFilteredItems(newFilters).length} of ${validationItems.length} items`
    });
  };

  const handleShowSourceReliability = () => {
    if (selectedItem) {
      setShowSourceReliability(true);
    }
  };

  const handleShowDataImpact = () => {
    if (selectedItem) {
      setShowDataImpact(true);
    }
  };

  const handleShowExpertReview = () => {
    if (selectedItem) {
      setShowExpertReview(true);
    }
  };

  const getFilteredItems = (filterOptions: FilterOptions = filters) => {
    return validationItems.filter(item => {
      // Apply search query filter
      if (searchQuery && !matchesSearch(item, searchQuery)) {
        return false;
      }

      // Apply severity filters
      if (filterOptions.severity.length > 0 && !filterOptions.severity.includes(item.severity)) {
        return false;
      }

      // Apply status filters
      if (filterOptions.status.length > 0 && !filterOptions.status.includes(item.status)) {
        return false;
      }

      // Apply data type filter
      if (filterOptions.dataType && item.dataType !== filterOptions.dataType) {
        return false;
      }

      // Apply location filter
      if (filterOptions.location && !item.location.toLowerCase().includes(filterOptions.location.toLowerCase())) {
        return false;
      }

      // Apply source filter
      if (filterOptions.source && item.source !== filterOptions.source) {
        return false;
      }
      
      // Apply assignee filter
      if (filterOptions.assignee) {
        if (filterOptions.assignee === 'unassigned' && item.assignedTo !== null) {
          return false;
        } else if (filterOptions.assignee !== 'unassigned' && item.assignedTo !== filterOptions.assignee) {
          return false;
        }
      }

      // Apply change magnitude filter
      if (item.oldValue !== undefined && item.newValue !== undefined) {
        const changePct = Math.abs((item.newValue - item.oldValue) / item.oldValue * 100);
        if (changePct > filterOptions.changeMagnitude[1]) {
          return false;
        }
      }

      return true;
    });
  };

  const matchesSearch = (item: ValidationItem, query: string) => {
    query = query.toLowerCase();
    return (
      item.id.toLowerCase().includes(query) ||
      item.dataType.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.source.toLowerCase().includes(query) ||
      item.issueType.toLowerCase().includes(query) ||
      (item.assignedTo && item.assignedTo.toLowerCase().includes(query))
    );
  };

  // Get filtered items based on search query and filters
  const filteredItems = getFilteredItems();

  return (
    <div className="h-full flex flex-col">
      <ValidationHeader 
        pendingCount={validationItems.filter(item => item.status === 'New').length}
        criticalCount={validationItems.filter(item => item.severity === 'Critical').length}
        onSearch={handleSearchChange}
        onBatchAction={handleBatchAction}
      />
      
      <div className="px-4 py-2 border-b flex justify-between items-center">
        <Tabs defaultValue="list" value={view} onValueChange={(v) => setView(v as 'list' | 'board')} className="h-full">
          <TabsList>
            <TabsTrigger value="list">List View</TabsTrigger>
            <TabsTrigger value="board">Board View</TabsTrigger>
          </TabsList>
        </Tabs>

        <ValidationFilterDrawer onApplyFilters={handleApplyFilters} />
      </div>
      
      <div className="flex-1 flex overflow-hidden">
        <div className={`flex-1 transition-all ${showReviewPanel ? 'w-1/2' : 'w-full'}`}>
          <TabsContent value="list" className="h-full flex-1 overflow-auto m-0 p-0">
            <ValidationQueue 
              items={filteredItems} 
              searchQuery={searchQuery}
              onSelectItem={handleSelectItem}
              onStatusChange={handleStatusChange}
              onAssign={handleAssign}
            />
          </TabsContent>
          
          <TabsContent value="board" className="h-full flex-1 overflow-auto m-0 p-0">
            <ValidationBoard 
              items={filteredItems}
              searchQuery={searchQuery}
              onSelectItem={handleSelectItem}
              onStatusChange={handleStatusChange}
            />
          </TabsContent>
        </div>
        
        {showReviewPanel && selectedItem && (
          <div className="w-1/2 border-l">
            <DataReviewPanel 
              item={selectedItem} 
              onClose={handleCloseReviewPanel} 
              onStatusChange={(newStatus) => handleStatusChange(selectedItem.id, newStatus)}
              onAssign={(assignee) => handleAssign(selectedItem.id, assignee)}
              onShowSourceReliability={handleShowSourceReliability}
              onShowDataImpact={handleShowDataImpact}
              onShowExpertReview={handleShowExpertReview}
            />
          </div>
        )}
      </div>
      
      <ValidationMetrics />
      
      {/* Modals */}
      {selectedItem && (
        <>
          <SourceReliabilityModal 
            sourceName={selectedItem.source}
            isOpen={showSourceReliability}
            onClose={() => setShowSourceReliability(false)}
          />
          
          <DataImpactModal 
            dataType={selectedItem.dataType}
            location={selectedItem.location}
            oldValue={selectedItem.oldValue}
            newValue={selectedItem.newValue}
            isOpen={showDataImpact}
            onClose={() => setShowDataImpact(false)}
          />
          
          <ExpertReviewModal
            itemId={selectedItem.id}
            dataType={selectedItem.dataType}
            isOpen={showExpertReview}
            onClose={() => setShowExpertReview(false)}
          />
        </>
      )}
    </div>
  );
};
