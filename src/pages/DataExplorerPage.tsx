
import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { DataExplorer } from '@/components/data-explorer/DataExplorer';

const DataExplorerPage = () => {
  return (
    <DashboardLayout>
      <DataExplorer />
    </DashboardLayout>
  );
};

export default DataExplorerPage;
