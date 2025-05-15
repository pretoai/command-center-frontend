
export interface ExpertReviewModalProps {
  itemId: string;
  dataType: string;
  isOpen: boolean;
  onClose: () => void;
}

export interface ExpertiseOption {
  value: string;
  label: string;
}

export const expertiseOptions: ExpertiseOption[] = [
  { value: 'data-science', label: 'Data Science' },
  { value: 'domain-expert', label: 'Domain Expert' },
  { value: 'system-analyst', label: 'System Analyst' },
  { value: 'security', label: 'Security Expert' },
  { value: 'source-expert', label: 'Source API Expert' }
];
