
export interface Metric {
  id: string;
  name: string;
  description: string;
  category: string;
  dataType: 'number' | 'percentage' | 'boolean' | 'text';
  unit?: string;
  status: 'active' | 'inactive' | 'configuring';
  validationRules: ValidationRule[];
  sources: string[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  tags: string[];
  priority: 'high' | 'medium' | 'low';
  isSystem: boolean;
  formula?: string;
  
  // Additional properties used in MetricConfigurationLogic
  dataSourceCount: number;
  lastUpdated: string;
  version: string;
  usedInCities: number;
  confidenceScore: number;
}

export interface ValidationRule {
  id: string;
  type: 'range' | 'required' | 'format' | 'custom';
  parameters: Record<string, any>;
  errorMessage: string;
  isActive: boolean;
}

export interface MetricData {
  metricId: string;
  value: number | string | boolean;
  timestamp: string;
  source: string;
  cityId: string;
  verified: boolean;
  confidence: number;
}
