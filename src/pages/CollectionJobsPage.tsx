
import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { CollectionJobsHeader } from '@/components/collection-jobs/CollectionJobsHeader';
import { JobsList } from '@/components/collection-jobs/JobsList';
import { JobsBoard } from '@/components/collection-jobs/JobsBoard';
import { JobsCalendar } from '@/components/collection-jobs/JobsCalendar';
import { QueueManagementPanel } from '@/components/collection-jobs/QueueManagementPanel';
import { SystemHealthSummary } from '@/components/collection-jobs/SystemHealthSummary';
import { CreateJobModal } from '@/components/collection-jobs/CreateJobModal';
import { JobDetailView } from '@/components/collection-jobs/JobDetailView';
import { JobDependenciesModal } from '@/components/collection-jobs/JobDependenciesModal';
import { AdvancedFilterPanel } from '@/components/collection-jobs/AdvancedFilterPanel';
import { QueueManagementModal } from '@/components/collection-jobs/QueueManagementModal';
import { BatchOperationModal } from '@/components/collection-jobs/BatchOperationModal';
import { FailedJobAnalysisModal } from '@/components/collection-jobs/FailedJobAnalysisModal';

const CollectionJobsPage = () => {
  const [activeView, setActiveView] = useState<'list' | 'board' | 'calendar'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [showJobDetail, setShowJobDetail] = useState(false);
  const [showDependencies, setShowDependencies] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [showQueueManagement, setShowQueueManagement] = useState(false);
  const [showBatchOperations, setShowBatchOperations] = useState(false);
  const [showFailedJobAnalysis, setShowFailedJobAnalysis] = useState(false);
  const [selectedJobs, setSelectedJobs] = useState<string[]>([]);
  
  // Mock data for active jobs, queue size, and system load
  const stats = {
    activeJobs: 7,
    queueSize: 12,
    systemLoad: 68
  };

  const [filters, setFilters] = useState({
    status: [],
    type: [],
    priority: [],
    createdBy: '',
    dateRange: { from: undefined, to: undefined },
    duration: { min: 0, max: 240 },
    tags: []
  });

  const handleJobClick = (jobId: string) => {
    setSelectedJobId(jobId);
    setShowJobDetail(true);
  };

  const handleShowDependencies = (jobId: string) => {
    setSelectedJobId(jobId);
    setShowDependencies(true);
  };

  const handleApplyFilters = (newFilters: any) => {
    setFilters(newFilters);
    setShowAdvancedFilters(false);
  };

  return (
    <DashboardLayout>
      <div className="container p-6 mx-auto space-y-6">
        <CollectionJobsHeader 
          stats={stats}
          activeView={activeView}
          setActiveView={setActiveView}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onCreateJob={() => setIsCreateModalOpen(true)}
          onShowQueueManagement={() => setShowQueueManagement(true)}
          onShowBatchOperations={() => setShowBatchOperations(true)}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {activeView === 'list' && (
              <JobsList 
                searchQuery={searchQuery} 
                onJobClick={handleJobClick}
                onShowDependencies={handleShowDependencies}
              />
            )}
            {activeView === 'board' && (
              <JobsBoard 
                onJobClick={handleJobClick}
              />
            )}
            {activeView === 'calendar' && (
              <JobsCalendar 
                onJobClick={handleJobClick}
              />
            )}
          </div>
          
          <div className="space-y-6">
            <QueueManagementPanel />
            <SystemHealthSummary />
          </div>
        </div>
      </div>
      
      <CreateJobModal 
        open={isCreateModalOpen} 
        onOpenChange={setIsCreateModalOpen}
      />

      {selectedJobId && (
        <>
          <JobDetailView
            isOpen={showJobDetail}
            onClose={() => setShowJobDetail(false)}
            jobId={selectedJobId}
          />

          <JobDependenciesModal
            isOpen={showDependencies}
            onClose={() => setShowDependencies(false)}
            jobId={selectedJobId}
          />
        </>
      )}

      <AdvancedFilterPanel
        isOpen={showAdvancedFilters}
        onClose={() => setShowAdvancedFilters(false)}
        onApplyFilters={handleApplyFilters}
        currentFilters={filters}
      />

      <QueueManagementModal
        isOpen={showQueueManagement}
        onClose={() => setShowQueueManagement(false)}
      />

      <BatchOperationModal
        selectedJobs={selectedJobs}
        isOpen={showBatchOperations}
        onClose={() => setShowBatchOperations(false)}
      />

      <FailedJobAnalysisModal
        jobId={selectedJobId || ''}
        isOpen={showFailedJobAnalysis}
        onClose={() => setShowFailedJobAnalysis(false)}
      />
    </DashboardLayout>
  );
};

export default CollectionJobsPage;
