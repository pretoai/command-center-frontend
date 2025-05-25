
import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { CollectionJobsHeader } from '@/components/collection-jobs/CollectionJobsHeader';
import { JobsList } from '@/components/collection-jobs/JobsList';
import { JobsBoard } from '@/components/collection-jobs/JobsBoard';
import { JobsCalendar } from '@/components/collection-jobs/JobsCalendar';
import { CreateJobModal } from '@/components/collection-jobs/CreateJobModal';
import { QueueManagementModal } from '@/components/collection-jobs/QueueManagementModal';
import { BatchOperationModal } from '@/components/collection-jobs/BatchOperationModal';
import { JobDetailView } from '@/components/collection-jobs/JobDetailView';
import { JobDependenciesModal } from '@/components/collection-jobs/JobDependenciesModal';

const CollectionJobsPage = () => {
  const [activeView, setActiveView] = useState<'list' | 'board' | 'calendar'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateJob, setShowCreateJob] = useState(false);
  const [showQueueManagement, setShowQueueManagement] = useState(false);
  const [showBatchOperations, setShowBatchOperations] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [showDependencies, setShowDependencies] = useState<string | null>(null);

  // Mock stats - in a real app, this would come from an API
  const stats = {
    activeJobs: 12,
    queueSize: 25,
    systemLoad: 68
  };

  const handleJobClick = (jobId: string) => {
    setSelectedJobId(jobId);
  };

  const handleShowDependencies = (jobId: string) => {
    setShowDependencies(jobId);
  };

  const handleCreateJob = () => {
    setShowCreateJob(true);
  };

  return (
    <DashboardLayout>
      <div className="h-full flex flex-col p-6 space-y-6">
        <CollectionJobsHeader
          stats={stats}
          activeView={activeView}
          setActiveView={setActiveView}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onCreateJob={handleCreateJob}
        />

        <div className="flex-1 overflow-hidden">
          {activeView === 'list' && (
            <JobsList 
              searchQuery={searchQuery}
            />
          )}

          {activeView === 'board' && (
            <JobsBoard />
          )}

          {activeView === 'calendar' && (
            <JobsCalendar />
          )}
        </div>

        {/* Modals */}
        <CreateJobModal
          isOpen={showCreateJob}
          onClose={() => setShowCreateJob(false)}
          onJobCreated={(job) => {
            console.log('Job created:', job);
            setShowCreateJob(false);
          }}
        />

        <QueueManagementModal
          isOpen={showQueueManagement}
          onClose={() => setShowQueueManagement(false)}
        />

        <BatchOperationModal
          isOpen={showBatchOperations}
          onClose={() => setShowBatchOperations(false)}
          selectedJobs={[]}
          onOperationComplete={() => setShowBatchOperations(false)}
        />

        {selectedJobId && (
          <JobDetailView
            jobId={selectedJobId}
            isOpen={!!selectedJobId}
            onClose={() => setSelectedJobId(null)}
          />
        )}

        {showDependencies && (
          <JobDependenciesModal
            jobId={showDependencies}
            isOpen={!!showDependencies}
            onClose={() => setShowDependencies(null)}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

export default CollectionJobsPage;
