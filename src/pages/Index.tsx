import React from 'react';
import { BarChart3, Database, Calendar, AlertTriangle, TrendingUp, Shield } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatusCard from "@/components/dashboard/StatusCard";
import CityStatusGrid from "@/components/dashboard/CityStatusGrid";
import SystemHealthSection from "@/components/dashboard/SystemHealthSection";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import AlertPanel from "@/components/dashboard/AlertPanel";
import { SystemStatusIndicator } from "@/components/dashboard/SystemStatusIndicator";
import { MetricsPanel } from "@/components/dashboard/MetricsPanel";

// Mock data for testing
const mockCities = Array(50).fill(null).map((_, index) => ({
  id: `city-${index}`,
  name: `City ${index + 1}`,
  region: `Region ${Math.floor(index / 10) + 1}`,
  status: ['healthy', 'warning', 'critical'][Math.floor(Math.random() * 3)] as 'healthy' | 'warning' | 'critical',
  completeness: Math.floor(Math.random() * 100),
  lastUpdate: `${Math.floor(Math.random() * 24)}h ago`
}));

const mockActivities = [
  { id: '1', type: 'collection' as const, message: 'NYC data collection completed', user: 'System', timestamp: '5m ago', status: 'success' as const },
  { id: '2', type: 'validation' as const, message: 'Miami data failed validation', user: 'System', timestamp: '15m ago', status: 'error' as const },
  { id: '3', type: 'configuration' as const, message: 'Updated crime data source', user: 'Admin', timestamp: '1h ago', status: 'success' as const },
  { id: '4', type: 'collection' as const, message: 'Los Angeles data collection started', user: 'System', timestamp: '2h ago', status: 'success' as const },
  { id: '5', type: 'alert' as const, message: 'Weather API limit approaching', timestamp: '3h ago', status: 'warning' as const },
  { id: '6', type: 'validation' as const, message: 'Chicago data passed validation', user: 'System', timestamp: '5h ago', status: 'success' as const },
  { id: '7', type: 'configuration' as const, message: 'Added new data source', user: 'Admin', timestamp: '1d ago', status: 'success' as const },
];

const mockAlerts = [
  { 
    id: '1', 
    title: 'API Rate Limit Exceeded', 
    description: 'Weather data API has exceeded its rate limit. Collection jobs may fail.',
    severity: 'critical' as const, 
    timestamp: '10 minutes ago'
  },
  {
    id: '2',
    title: 'Data Validation Failed',
    description: 'Crime data for Miami failed validation checks. Manual review needed.',
    severity: 'warning' as const,
    timestamp: '35 minutes ago'
  },
  {
    id: '3',
    title: 'Collection Job Stalled',
    description: 'Seattle data collection job has been running for over 2 hours.',
    severity: 'warning' as const,
    timestamp: '1 hour ago'
  },
  {
    id: '4',
    title: 'New Data Source Available',
    description: 'Transportation safety metrics now available for integration.',
    severity: 'info' as const,
    timestamp: '3 hours ago'
  },
];

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">
              Central command center for safety data collection
            </p>
          </div>
          <SystemStatusIndicator />
        </div>
        
        {/* Metrics Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatusCard
            title="Active Data Sources"
            value={42}
            icon={<Database className="h-4 w-4 text-primary" />}
            trend={{ value: 12, isPositive: true }}
            status="success"
          />
          <StatusCard
            title="Collection Jobs Today"
            value={156}
            icon={<Calendar className="h-4 w-4 text-primary" />}
            trend={{ value: 8, isPositive: true }}
            status="success"
          />
          <StatusCard
            title="Overall Data Completeness"
            value="78%"
            icon={<BarChart3 className="h-4 w-4 text-primary" />}
            trend={{ value: 5, isPositive: true }}
            status="success"
          />
          <StatusCard
            title="Active Alerts"
            value={7}
            icon={<AlertTriangle className="h-4 w-4 text-primary" />}
            trend={{ value: 2, isPositive: false }}
            status="warning"
          />
        </div>

        {/* Metrics Panel */}
        <MetricsPanel />
        
        {/* Main Content Grid */}
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <CityStatusGrid cities={mockCities} />
          </div>
          <div>
            <AlertPanel alerts={mockAlerts} />
          </div>
        </div>
        
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SystemHealthSection />
          </div>
          <div>
            <ActivityFeed activities={mockActivities} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
