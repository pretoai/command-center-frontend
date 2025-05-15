import React, { useState } from 'react';
import { DataSource } from '@/pages/DataSourcesPage';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge"; // Added Badge import

interface AddSourceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (source: Partial<DataSource>) => void;
}

export function AddSourceDialog({
  open,
  onOpenChange,
  onSubmit
}: AddSourceDialogProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<DataSource>>({
    name: '',
    type: 'api',
    categories: [],
    description: ''
  });

  const [selectedCategories, setSelectedCategories] = useState<Record<string, boolean>>({
    crime: false,
    emergencies: false,
    traffic: false,
    weather: false,
    transportation: false,
    infrastructure: false,
    events: false,
    'public-perception': false,
    'natural-disasters': false,
    health: false,
    incidents: false,
    'safety-checks': false
  });

  const handleTypeChange = (value: string) => {
    setFormData({
      ...formData,
      type: value as DataSource['type']
    });
  };

  const handleCategoryToggle = (category: string, checked: boolean) => {
    setSelectedCategories({
      ...selectedCategories,
      [category]: checked
    });

    const updatedCategories = Object.entries(selectedCategories)
      .filter(([cat, isSelected]) => cat === category ? checked : isSelected)
      .map(([cat]) => cat);

    setFormData({
      ...formData,
      categories: updatedCategories
    });
  };

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    onSubmit(formData);
    setStep(1);
    setFormData({
      name: '',
      type: 'api',
      categories: [],
      description: ''
    });
    setSelectedCategories(Object.keys(selectedCategories).reduce((acc, key) => ({
      ...acc,
      [key]: false
    }), {} as Record<string, boolean>));
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="name">Source Name</Label>
              <Input
                id="name"
                placeholder="Enter source name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Source Type</Label>
              <RadioGroup
                value={formData.type}
                onValueChange={handleTypeChange}
                className="grid grid-cols-1 gap-2"
              >
                <div className="flex items-center space-x-2 rounded-md border p-3">
                  <RadioGroupItem value="api" id="api" />
                  <Label htmlFor="api" className="flex-1 cursor-pointer">API Source</Label>
                </div>
                <div className="flex items-center space-x-2 rounded-md border p-3">
                  <RadioGroupItem value="web-scraper" id="web-scraper" />
                  <Label htmlFor="web-scraper" className="flex-1 cursor-pointer">Web Scraper</Label>
                </div>
                <div className="flex items-center space-x-2 rounded-md border p-3">
                  <RadioGroupItem value="social-listener" id="social-listener" />
                  <Label htmlFor="social-listener" className="flex-1 cursor-pointer">Social Listener</Label>
                </div>
                <div className="flex items-center space-x-2 rounded-md border p-3">
                  <RadioGroupItem value="partner-feed" id="partner-feed" />
                  <Label htmlFor="partner-feed" className="flex-1 cursor-pointer">Partner Feed</Label>
                </div>
                <div className="flex items-center space-x-2 rounded-md border p-3">
                  <RadioGroupItem value="manual-input" id="manual-input" />
                  <Label htmlFor="manual-input" className="flex-1 cursor-pointer">Manual Input</Label>
                </div>
              </RadioGroup>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Enter source description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Associated Safety Metrics</Label>
              <p className="text-muted-foreground text-sm mb-2">Select the safety metrics this source will provide data for</p>
              
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(selectedCategories).map(([category, isSelected]) => (
                  <div key={category} className="flex items-center space-x-2">
                    <Checkbox 
                      id={`category-${category}`} 
                      checked={isSelected}
                      onCheckedChange={(checked) => 
                        handleCategoryToggle(category, checked as boolean)
                      }
                    />
                    <Label 
                      htmlFor={`category-${category}`}
                      className="capitalize cursor-pointer"
                    >
                      {category.replace('-', ' ')}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
        
      case 3:
        return renderConnectionConfig();
        
      case 4:
        return (
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Collection Settings</Label>
              <p className="text-muted-foreground text-sm mb-4">Set how often this source should be checked for new data</p>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="frequency">Collection Frequency</Label>
                  <select 
                    id="frequency" 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="15min">Every 15 minutes</option>
                    <option value="30min">Every 30 minutes</option>
                    <option value="1hour">Every hour</option>
                    <option value="3hours">Every 3 hours</option>
                    <option value="6hours">Every 6 hours</option>
                    <option value="12hours">Every 12 hours</option>
                    <option value="1day">Daily</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority Level</Label>
                  <select 
                    id="priority" 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox id="notifications" />
                  <Label htmlFor="notifications">
                    Enable failure notifications
                  </Label>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 5:
        return (
          <div className="space-y-4 py-2">
            <div>
              <h4 className="font-medium">Review Configuration</h4>
              <p className="text-muted-foreground text-sm mb-4">Confirm your data source configuration</p>
            </div>
            
            <div className="space-y-3 bg-muted/30 rounded-lg p-4">
              <div>
                <span className="text-sm text-muted-foreground">Source Name:</span>
                <p className="font-medium">{formData.name}</p>
              </div>
              
              <div>
                <span className="text-sm text-muted-foreground">Type:</span>
                <p className="font-medium capitalize">{formData.type?.replace('-', ' ')}</p>
              </div>
              
              {formData.description && (
                <div>
                  <span className="text-sm text-muted-foreground">Description:</span>
                  <p>{formData.description}</p>
                </div>
              )}
              
              <div>
                <span className="text-sm text-muted-foreground">Categories:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {formData.categories && formData.categories.length > 0 ? (
                    formData.categories.map((category) => (
                      <Badge key={category} variant="outline">
                        {category.replace('-', ' ')}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-muted-foreground text-xs">No categories selected</span>
                  )}
                </div>
              </div>
              
              {formData.type === 'api' && formData.url && (
                <div>
                  <span className="text-sm text-muted-foreground">API Endpoint:</span>
                  <p className="font-medium">{formData.url}</p>
                </div>
              )}
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  const renderConnectionConfig = () => {
    switch (formData.type) {
      case 'api':
        return (
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="url">API Endpoint URL</Label>
              <Input
                id="url"
                placeholder="https://api.example.com/data"
                value={formData.url || ''}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="auth-type">Authentication Method</Label>
              <select 
                id="auth-type" 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="none">No Authentication</option>
                <option value="api-key">API Key</option>
                <option value="basic">Basic Auth</option>
                <option value="bearer">Bearer Token</option>
                <option value="oauth2">OAuth 2.0</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="api-key">API Key</Label>
              <Input
                id="api-key"
                type="password"
                placeholder="Enter API key"
                value={formData.apiKey || ''}
                onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
              />
            </div>
            
            <Button type="button" className="w-full" variant="outline">
              Test Connection
            </Button>
          </div>
        );
        
      case 'web-scraper':
        return (
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="target-url">Target URL</Label>
              <Input
                id="target-url"
                placeholder="https://example.com/data-page"
                value={formData.url || ''}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="selector">CSS Selector</Label>
              <Input
                id="selector"
                placeholder="table.data-table tr"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox id="javascript" />
              <Label htmlFor="javascript">
                Enable JavaScript rendering
              </Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox id="pagination" />
              <Label htmlFor="pagination">
                Handle pagination
              </Label>
            </div>
            
            <Button type="button" className="w-full" variant="outline">
              Test Scraper
            </Button>
          </div>
        );
        
      case 'social-listener':
        return (
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="platform">Social Platform</Label>
              <select 
                id="platform" 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="twitter">Twitter/X</option>
                <option value="facebook">Facebook</option>
                <option value="instagram">Instagram</option>
                <option value="reddit">Reddit</option>
                <option value="youtube">YouTube</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="keywords">Keywords/Hashtags</Label>
              <Textarea
                id="keywords"
                placeholder="Enter keywords or hashtags, one per line"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="api-credentials">API Credentials</Label>
              <Input
                id="api-credentials"
                type="password"
                placeholder="Enter API credentials"
              />
            </div>
            
            <Button type="button" className="w-full" variant="outline">
              Test Query
            </Button>
          </div>
        );
        
      case 'partner-feed':
        return (
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="feed-url">Feed URL</Label>
              <Input
                id="feed-url"
                placeholder="https://partner.example.com/feed.json"
                value={formData.url || ''}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="format">Feed Format</Label>
              <select 
                id="format" 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="json">JSON</option>
                <option value="xml">XML</option>
                <option value="csv">CSV</option>
                <option value="rss">RSS</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="auth-key">Authentication Key</Label>
              <Input
                id="auth-key"
                type="password"
                placeholder="Enter authentication key"
                value={formData.apiKey || ''}
                onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
              />
            </div>
            
            <Button type="button" className="w-full" variant="outline">
              Test Feed
            </Button>
          </div>
        );
        
      case 'manual-input':
        return (
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="upload-template">Data Template</Label>
              <div className="flex gap-2">
                <Input
                  id="upload-template"
                  type="file"
                />
                <Button variant="outline" size="sm">
                  Download Example
                </Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="input-format">Input Format</Label>
              <select 
                id="input-format" 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="csv">CSV</option>
                <option value="excel">Excel</option>
                <option value="json">JSON</option>
                <option value="form">Web Form</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox id="validation" checked />
              <Label htmlFor="validation">
                Enable data validation
              </Label>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  const isNextDisabled = () => {
    if (step === 1 && !formData.name) {
      return true;
    }
    
    if (step === 3) {
      if (formData.type === 'api' && !formData.url) {
        return true;
      }
      if (formData.type === 'web-scraper' && !formData.url) {
        return true;
      }
      if (formData.type === 'partner-feed' && !formData.url) {
        return true;
      }
    }
    
    return false;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            {step === 1 && "Add New Data Source"}
            {step === 2 && "Select Safety Metrics"}
            {step === 3 && "Configure Connection"}
            {step === 4 && "Collection Settings"}
            {step === 5 && "Review & Create"}
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex mb-4">
          {[1, 2, 3, 4, 5].map((s) => (
            <div key={s} className="flex-1 flex items-center">
              <div 
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                  s === step 
                    ? 'bg-primary text-primary-foreground' 
                    : s < step
                    ? 'bg-primary/20'
                    : 'bg-muted'
                }`}
              >
                {s}
              </div>
              {s < 5 && (
                <div 
                  className={`flex-1 h-1 ${
                    s < step ? 'bg-primary/30' : 'bg-muted'
                  }`}
                ></div>
              )}
            </div>
          ))}
        </div>
        
        {renderStepContent()}
        
        <DialogFooter>
          {step > 1 && (
            <Button variant="outline" onClick={handleBack}>
              Back
            </Button>
          )}
          <Button 
            onClick={step === 5 ? handleSubmit : handleNext}
            disabled={isNextDisabled()}
          >
            {step === 5 ? 'Create Source' : 'Next'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
