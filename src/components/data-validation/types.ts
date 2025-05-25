
export interface ValidationItem {
  id: string;
  field: string;
  value: string;
  expected: string;
  status: 'pending' | 'valid' | 'invalid' | 'anomaly' | 'in-review' | 'validated' | 'rejected' | 'needs-more-data';
  source: string;
  confidence: number;
  lastUpdated: string;
  // Additional properties for DataReviewPanel
  severity?: 'Low' | 'Medium' | 'High' | 'Critical';
  dataType?: string;
  location?: string;
  detectionTime?: string;
  issueType?: string;
  description?: string;
  oldValue?: number;
  newValue?: number;
  assignedTo?: string;
}
