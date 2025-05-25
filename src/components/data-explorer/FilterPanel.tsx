
import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { X, Filter } from "lucide-react";

interface FilterPanelProps {
  className?: string;
  onClose: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ className, onClose }) => {
  return (
    <div className={className}>
      <div className="p-4 border-b flex items-center justify-between">
        <div className="flex items-center">
          <Filter className="h-4 w-4 mr-2" />
          <h3 className="font-medium">Advanced Filters</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="p-4 space-y-6 overflow-y-auto">
        {/* Filter by Source */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Filter by Source</Label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Switch id="city-portal" />
              <Label htmlFor="city-portal" className="text-sm">City Open Data Portal</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="police-api" />
              <Label htmlFor="police-api" className="text-sm">Police Data API</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="traffic-auth" />
              <Label htmlFor="traffic-auth" className="text-sm">Traffic Authority</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="municipal-db" />
              <Label htmlFor="municipal-db" className="text-sm">Municipal Database</Label>
            </div>
          </div>
        </div>
        
        <Separator />
        
        {/* Filter by Value Range */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Filter by Value Range</Label>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs">Safety Index Range</Label>
              <Slider defaultValue={[0, 100]} max={100} step={1} className="w-full" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0</span>
                <span>100</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label className="text-xs">Incident Count Range</Label>
              <Slider defaultValue={[0, 500]} max={500} step={10} className="w-full" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0</span>
                <span>500+</span>
              </div>
            </div>
          </div>
        </div>
        
        <Separator />
        
        {/* Filter by Status */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Filter by Status</Label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Switch id="verified" defaultChecked />
              <Label htmlFor="verified" className="text-sm">Verified</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="unverified" />
              <Label htmlFor="unverified" className="text-sm">Unverified</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="pending" />
              <Label htmlFor="pending" className="text-sm">Pending Review</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="flagged" />
              <Label htmlFor="flagged" className="text-sm">Flagged</Label>
            </div>
          </div>
        </div>
        
        <Separator />
        
        {/* Filter by Collection Method */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Filter by Collection Method</Label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Switch id="automated" defaultChecked />
              <Label htmlFor="automated" className="text-sm">Automated Collection</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="manual" />
              <Label htmlFor="manual" className="text-sm">Manual Entry</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="api" defaultChecked />
              <Label htmlFor="api" className="text-sm">API Integration</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="crowdsourced" />
              <Label htmlFor="crowdsourced" className="text-sm">Crowdsourced</Label>
            </div>
          </div>
        </div>
        
        <Separator />
        
        {/* Custom Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Custom Filter</Label>
          <div className="space-y-2">
            <Input placeholder="Field name" />
            <Input placeholder="Filter value" />
            <Button variant="outline" size="sm" className="w-full">
              Add Custom Filter
            </Button>
          </div>
        </div>
      </div>
      
      <div className="p-4 border-t space-y-2">
        <Button className="w-full">Save Filter Set</Button>
        <Button variant="outline" className="w-full">Clear All Filters</Button>
      </div>
    </div>
  );
};
