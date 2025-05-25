
export interface ValidationItem {
  id: string;
  field: string;
  value: string;
  expected: string;
  status: 'pending' | 'valid' | 'invalid' | 'anomaly';
  source: string;
  confidence: number;
  lastUpdated: string;
}
