
import React from 'react';
import { Database, Globe, Radio, Users, FileText } from "lucide-react";

interface DataSourceTypeFilterProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const DataSourceTypeFilter: React.FC<DataSourceTypeFilterProps> = ({
  activeTab,
  setActiveTab
}) => {
  const tabs = [
    { id: 'all', label: 'All Sources', icon: null },
    { id: 'api', label: 'API Sources', icon: <Database className="h-4 w-4 mr-2" /> },
    { id: 'web-scraper', label: 'Web Scrapers', icon: <Globe className="h-4 w-4 mr-2" /> },
    { id: 'social-listener', label: 'Social Listeners', icon: <Radio className="h-4 w-4 mr-2" /> },
    { id: 'partner-feed', label: 'Partner Feeds', icon: <Users className="h-4 w-4 mr-2" /> },
    { id: 'manual-input', label: 'Manual Inputs', icon: <FileText className="h-4 w-4 mr-2" /> }
  ];
  
  return (
    <div className="border-b">
      <div className="flex overflow-x-auto hide-scrollbar">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center px-4 py-3 font-medium text-sm whitespace-nowrap border-b-2 transition-colors ${
              activeTab === tab.id ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DataSourceTypeFilter;
