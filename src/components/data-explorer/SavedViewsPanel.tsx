
import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  X, 
  Star, 
  Eye, 
  Edit, 
  Trash2, 
  Plus 
} from "lucide-react";

interface SavedViewsPanelProps {
  className?: string;
  onClose: () => void;
}

export const SavedViewsPanel: React.FC<SavedViewsPanelProps> = ({ className, onClose }) => {
  const savedViews = [
    {
      id: '1',
      name: 'Safety Overview Dashboard',
      creator: 'John Smith',
      lastUsed: '2 hours ago',
      description: 'Overall safety metrics across all cities',
      favorite: true
    },
    {
      id: '2',
      name: 'NYC Crime Trends',
      creator: 'Amanda Lee',
      lastUsed: '1 day ago',
      description: 'Crime trend analysis for New York City',
      favorite: false
    },
    {
      id: '3',
      name: 'Traffic Safety Comparison',
      creator: 'David Kim',
      lastUsed: '3 days ago',
      description: 'Traffic safety metrics comparison across cities',
      favorite: true
    },
    {
      id: '4',
      name: 'Monthly Safety Report',
      creator: 'Sarah Johnson',
      lastUsed: '1 week ago',
      description: 'Monthly aggregated safety data for reporting',
      favorite: false
    }
  ];

  return (
    <div className={className}>
      <div className="p-4 border-b flex items-center justify-between">
        <h3 className="font-medium">Saved Views</h3>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="p-4">
        <Button className="w-full mb-4">
          <Plus className="h-4 w-4 mr-2" />
          Create New View
        </Button>
        
        <div className="space-y-3">
          {savedViews.map(view => (
            <div key={view.id} className="border rounded-lg p-3 hover:bg-accent/50">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center">
                  <Button variant="ghost" size="icon" className="h-6 w-6 mr-2">
                    <Star className={`h-3 w-3 ${view.favorite ? 'fill-yellow-400 text-yellow-400' : ''}`} />
                  </Button>
                  <h4 className="font-medium text-sm">{view.name}</h4>
                </div>
              </div>
              
              <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                {view.description}
              </p>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                <span>by {view.creator}</span>
                <span>{view.lastUsed}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <Button variant="outline" size="sm" className="h-7 px-2 text-xs">
                  <Eye className="h-3 w-3 mr-1" />
                  Load
                </Button>
                
                <div className="flex space-x-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7">
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="p-4 border-t">
        <Button variant="outline" className="w-full">
          <Plus className="h-4 w-4 mr-2" />
          Import View
        </Button>
      </div>
    </div>
  );
};
