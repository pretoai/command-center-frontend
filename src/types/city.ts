
export interface City {
  id: string;
  name: string;
  country: string;
  region: string;
  priority: 'high' | 'medium' | 'low';
  status: 'active' | 'in-setup' | 'paused';
  completeness: number;
  activeMetrics: number;
  lastUpdated: string;
  population?: number;
  timezone: string;
  // Additional properties used in components
  description?: string;
  frequency?: string;
  sources?: string[];
}
