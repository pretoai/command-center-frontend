
import React, { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { CollectionJobsHeader } from '@/components/collection-jobs/CollectionJobsHeader';
import { JobsList } from '@/components/collection-jobs/JobsList';
import { JobsBoard } from '@/components/collection-jobs/JobsBoard';
import { JobsCalendar } from '@/components/collection-jobs/JobsCalendar';
import { QueueManagementPanel } from '@/components/collection-jobs/QueueManagementPanel';
import { SystemHealthSummary } from '@/components/collection-jobs/SystemHealthSummary';
import { CreateJobModal } from '@/components/collection-jobs/CreateJobModal';

const CollectionJobsPage = () => {
  const [activeView, setActiveView] = useState<'list' | 'board' | 'calendar'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  
  // Mock data for active jobs, queue size, and system load
  const stats = {
    activeJobs: 7,
    queueSize: 12,
    systemLoad: 68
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
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {activeView === 'list' && <JobsList searchQuery={searchQuery} />}
            {activeView === 'board' && <JobsBoard />}
            {activeView === 'calendar' && <JobsCalendar />}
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
    </DashboardLayout>
  );
};

export default CollectionJobsPage;
