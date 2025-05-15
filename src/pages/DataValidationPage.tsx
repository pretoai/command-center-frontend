
import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { ValidationWorkspace } from '@/components/data-validation/ValidationWorkspace';

const DataValidationPage = () => {
  return (
    <DashboardLayout>
      <ValidationWorkspace />
    </DashboardLayout>
  );
};

export default DataValidationPage;
