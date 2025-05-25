
import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { SystemSettings } from '@/components/system-settings/SystemSettings';

const SystemSettingsPage = () => {
  return (
    <DashboardLayout>
      <SystemSettings />
    </DashboardLayout>
  );
};

export default SystemSettingsPage;
