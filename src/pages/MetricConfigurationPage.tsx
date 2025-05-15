
import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { MetricConfiguration } from '@/components/metrics/MetricConfiguration';

const MetricConfigurationPage = () => {
  return (
    <DashboardLayout>
      <MetricConfiguration />
    </DashboardLayout>
  );
};

export default MetricConfigurationPage;
