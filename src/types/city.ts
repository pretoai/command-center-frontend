
export interface City {
  id: string;
  name: string;
  country: string;
  region: string;
  status: 'active' | 'inSetup' | 'paused';
  priority: 'high' | 'medium' | 'low';
  completeness: number;
  activeMetrics: number;
  lastUpdated: string;
  frequency: string;
  description?: string;
  sources?: number;
}

export interface CityFilter {
  status: ('active' | 'inSetup' | 'paused')[];
  region: string;
  priority: ('high' | 'medium' | 'low')[];
  completenessRange: [number, number];
}
