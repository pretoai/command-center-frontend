
import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

const CityManagementPage = () => {
  return (
    <DashboardLayout>
      <div className="p-6">
        <h1 className="text-2xl font-semibold">City Management</h1>
        <p className="text-muted-foreground mt-2">
          This page will allow you to add, configure, and manage cities in the safety data collection system.
        </p>
      </div>
    </DashboardLayout>
  );
};

export default CityManagementPage;
