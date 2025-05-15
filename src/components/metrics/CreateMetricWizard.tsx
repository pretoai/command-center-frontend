
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { 
  CheckCircle,
  Database,
  Calculator,
  BarChart,
  LineChart,
  Eye,
  ArrowRight,
  ArrowLeft,
  Save
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";

// Define the form schema
const metricFormSchema = z.object({
  name: z.string().min(2, {
    message: "Metric name must be at least 2 characters.",
  }),
  category: z.string({
    required_error: "Please select a category.",
  }),
  description: z.string().min(10, {
    message: "Description must be at least 10 characters.",
  }),
  status: z.enum(["Active", "Draft"]),
  tags: z.string(),
  visibility: z.enum(["Internal", "Public"]),
  algorithmType: z.enum(["simple", "normalized", "ml", "custom"]),
  minScore: z.number().int().min(0),
  maxScore: z.number().int().min(1),
});

type MetricFormValues = z.infer<typeof metricFormSchema>;

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, totalSteps }) => {
  return (
    <div className="flex items-center space-x-2 mb-6">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div 
          key={index}
          className={`flex items-center ${index > 0 ? 'ml-2' : ''}`}
        >
          <div 
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              index < currentStep
                ? 'bg-green-100 text-green-600 border border-green-200'
                : index === currentStep
                ? 'bg-primary text-primary-foreground'
                : 'bg-gray-100 text-gray-400'
            }`}
          >
            {index < currentStep ? (
              <CheckCircle className="h-5 w-5" />
            ) : (
              <span>{index + 1}</span>
            )}
          </div>
          {index < totalSteps - 1 && (
            <div className={`h-1 w-10 ml-2 ${
              index < currentStep ? 'bg-green-200' : 'bg-gray-200'
            }`} />
          )}
        </div>
      ))}
    </div>
  );
};

const defaultValues: Partial<MetricFormValues> = {
  name: "",
  category: "",
  description: "",
  status: "Draft",
  tags: "",
  visibility: "Internal",
  algorithmType: "simple",
  minScore: 0,
  maxScore: 100,
};

interface CreateMetricWizardProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onMetricCreated: (metric: any) => void;
}

export const CreateMetricWizard: React.FC<CreateMetricWizardProps> = ({
  open, 
  onOpenChange, 
  onMetricCreated
}) => {
  const [step, setStep] = useState(0);
  const totalSteps = 6;
  
  const form = useForm<MetricFormValues>({
    resolver: zodResolver(metricFormSchema),
    defaultValues,
  });

  const stepTitles = [
    "Basic Information",
    "Data Sources",
    "Calculation Algorithm",
    "Scoring Scale",
    "Visualization Settings",
    "Review & Create"
  ];

  const stepIcons = [
    <Database key="database" className="h-5 w-5" />,
    <Database key="database" className="h-5 w-5" />,
    <Calculator key="calculator" className="h-5 w-5" />,
    <BarChart key="barchart" className="h-5 w-5" />,
    <LineChart key="linechart" className="h-5 w-5" />,
    <Eye key="eye" className="h-5 w-5" />
  ];

  const nextStep = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const onSubmit = (values: MetricFormValues) => {
    // Here we would typically send the data to an API
    console.log(values);
    
    // Create a new metric object
    const newMetric = {
      id: `M${Math.floor(1000 + Math.random() * 9000)}`,
      name: values.name,
      category: values.category,
      status: values.status,
      description: values.description,
      dataSourceCount: 3, // Mocked for now
      lastUpdated: new Date().toISOString().split('T')[0],
      version: '1.0',
      usedInCities: 0,
      confidenceScore: 75
    };
    
    // Close the dialog and notify the parent
    onMetricCreated(newMetric);
    toast.success("New metric created successfully");
    onOpenChange(false);
  };

  const mockDataSources = [
    { id: 'DS1', name: 'Police Reports API', reliability: 'High', coverage: '95%' },
    { id: 'DS2', name: 'Public Survey Data', reliability: 'Medium', coverage: '78%' },
    { id: 'DS3', name: 'Social Media Analysis', reliability: 'Low', coverage: '60%' },
    { id: 'DS4', name: 'Government Statistics', reliability: 'High', coverage: '90%' },
    { id: 'DS5', name: 'NGO Incident Reports', reliability: 'Medium', coverage: '75%' }
  ];

  // This is a simplified implementation of the steps
  const renderStepContent = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Metric Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Street Lighting Safety Index" {...field} />
                  </FormControl>
                  <FormDescription>
                    Give your metric a descriptive name.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select 
                    onValueChange={field.onChange} 
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Overall Safety">Overall Safety</SelectItem>
                      <SelectItem value="Harassment Level">Harassment Level</SelectItem>
                      <SelectItem value="Transportation Safety">Transportation Safety</SelectItem>
                      <SelectItem value="Health & Medical">Health & Medical</SelectItem>
                      <SelectItem value="Digital Safety">Digital Safety</SelectItem>
                      <SelectItem value="Cultural Safety">Cultural Safety</SelectItem>
                      <SelectItem value="Petty Crime">Petty Crime</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Select the category this metric belongs to.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Describe what this metric measures and how it's calculated..." 
                      className="min-h-[120px]" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select 
                      onValueChange={field.onChange} 
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Draft">Draft</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Draft metrics won't be used in calculations.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="visibility"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Visibility</FormLabel>
                    <Select 
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select visibility" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Internal">Internal Only</SelectItem>
                        <SelectItem value="Public">Publicly Visible</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Internal metrics are only visible to team members.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="tags"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tags</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Enter comma-separated tags (e.g. night, lighting, infrastructure)" 
                      {...field} 
                    />
                  </FormControl>
                  <FormDescription>
                    Add tags to help categorize and search for this metric.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );
      
      case 1: // Data Sources
        return (
          <div className="space-y-6">
            <div>
              <h4 className="font-medium mb-2">Select Data Sources</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Choose the data sources that will feed into this metric.
              </p>
              
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-muted/50">
                      <th className="px-4 py-3 text-left text-sm font-medium">Select</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Source Name</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Reliability</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Coverage</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Weight</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockDataSources.map((source, index) => (
                      <tr key={source.id} className={index % 2 === 0 ? "bg-white" : "bg-muted/20"}>
                        <td className="px-4 py-3">
                          <Checkbox id={`source-${source.id}`} />
                        </td>
                        <td className="px-4 py-3">{source.name}</td>
                        <td className="px-4 py-3">
                          <Badge className={
                            source.reliability === 'High' 
                              ? 'bg-green-500' 
                              : source.reliability === 'Medium' 
                              ? 'bg-yellow-500' 
                              : 'bg-red-500'
                          }>
                            {source.reliability}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">{source.coverage}</td>
                        <td className="px-4 py-3">
                          <Select defaultValue="medium">
                            <SelectTrigger className="w-24">
                              <SelectValue placeholder="Weight" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="high">High</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="low">Low</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-medium">Data Quality Requirements</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Minimum Data Freshness</label>
                  <Select defaultValue="7">
                    <SelectTrigger>
                      <SelectValue placeholder="Select requirement" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">24 hours</SelectItem>
                      <SelectItem value="7">7 days</SelectItem>
                      <SelectItem value="30">30 days</SelectItem>
                      <SelectItem value="90">90 days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Minimum Sources Required</label>
                  <Select defaultValue="2">
                    <SelectTrigger>
                      <SelectValue placeholder="Select minimum" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">At least 1</SelectItem>
                      <SelectItem value="2">At least 2</SelectItem>
                      <SelectItem value="3">At least 3</SelectItem>
                      <SelectItem value="all">All selected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 2: // Calculation Algorithm
        return (
          <div className="space-y-6">
            <FormField
              control={form.control}
              name="algorithmType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Algorithm Type</FormLabel>
                  <Select 
                    onValueChange={field.onChange} 
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select algorithm type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="simple">Simple Weighted Average</SelectItem>
                      <SelectItem value="normalized">Normalized Score</SelectItem>
                      <SelectItem value="ml">ML Model Output</SelectItem>
                      <SelectItem value="custom">Custom Formula</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Choose how the metric should be calculated.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="space-y-3">
              <h4 className="font-medium">Parameters</h4>
              
              {form.watch("algorithmType") === "simple" && (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    A simple weighted average multiplies each data point by its weight and divides by the sum of weights.
                  </p>
                  
                  <div className="p-4 bg-muted/30 rounded-md">
                    <div className="text-sm font-mono">
                      <span className="text-blue-600">score</span> = 
                      (<span className="text-green-600">source1Value</span> × <span className="text-purple-600">weight1</span> + 
                      <span className="text-green-600">source2Value</span> × <span className="text-purple-600">weight2</span> + ...) / 
                      (<span className="text-purple-600">weight1</span> + <span className="text-purple-600">weight2</span> + ...)
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Missing Data Handling</label>
                    <Select defaultValue="exclude">
                      <SelectTrigger>
                        <SelectValue placeholder="Select approach" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="exclude">Exclude from calculation</SelectItem>
                        <SelectItem value="zero">Treat as zero</SelectItem>
                        <SelectItem value="average">Use average of other sources</SelectItem>
                        <SelectItem value="previous">Use most recent value</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
              
              {form.watch("algorithmType") === "custom" && (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Define a custom formula using mathematical expressions.
                  </p>
                  
                  <Textarea 
                    className="font-mono min-h-[120px]"
                    placeholder="Enter your formula here. Use sourceN for data sources, e.g. (source1 * 0.6) + (source2 * 0.4)"
                  />
                  
                  <div>
                    <h5 className="text-sm font-medium mb-2">Available Variables</h5>
                    <div className="flex flex-wrap gap-2">
                      {mockDataSources.map((source, i) => (
                        <Badge key={source.id} variant="outline" className="bg-muted/50">
                          source{i+1}: {source.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium">Validation Rules</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox id="rule-range" />
                  <label htmlFor="rule-range" className="text-sm font-medium">
                    Enforce score range validation
                  </label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox id="rule-outlier" />
                  <label htmlFor="rule-outlier" className="text-sm font-medium">
                    Detect and handle outliers
                  </label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox id="rule-consistency" />
                  <label htmlFor="rule-consistency" className="text-sm font-medium">
                    Enforce consistency with historical data
                  </label>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 3: // Scoring Scale
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h4 className="font-medium">Score Range</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="minScore"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Minimum Score</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="maxScore"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Maximum Score</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium">Safety Level Thresholds</h4>
              <p className="text-sm text-muted-foreground">
                Define the score ranges for different safety levels.
              </p>
              
              <div className="py-6 px-2">
                <Slider 
                  defaultValue={[33, 66]} 
                  max={100} 
                  step={1}
                  className="py-4"
                />
                
                <div className="flex justify-between mt-2">
                  <div className="text-center">
                    <Badge className="bg-red-500 mb-2">Low Safety</Badge>
                    <div className="text-xs text-muted-foreground">0-33</div>
                  </div>
                  <div className="text-center">
                    <Badge className="bg-yellow-500 mb-2">Medium Safety</Badge>
                    <div className="text-xs text-muted-foreground">34-66</div>
                  </div>
                  <div className="text-center">
                    <Badge className="bg-green-500 mb-2">High Safety</Badge>
                    <div className="text-xs text-muted-foreground">67-100</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium">Normalization Settings</h4>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium">Apply Z-score normalization</label>
                  <Switch />
                </div>
                
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium">Normalize against global average</label>
                  <Switch />
                </div>
                
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium">Apply regional adjustment</label>
                  <Switch />
                </div>
              </div>
            </div>
          </div>
        );
      
      case 4: // Visualization Settings
        return (
          <div className="space-y-6">
            <div className="space-y-3">
              <h4 className="font-medium">Display Format</h4>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="border rounded-lg p-4 cursor-pointer hover:border-primary">
                  <div className="aspect-square rounded-full bg-blue-100 flex items-center justify-center mb-2">
                    <span className="text-lg font-bold text-blue-600">85</span>
                  </div>
                  <div className="text-xs font-medium text-center">Numerical</div>
                </div>
                
                <div className="border rounded-lg p-4 cursor-pointer hover:border-primary">
                  <div className="aspect-square rounded bg-green-100 flex items-center justify-center mb-2">
                    <span className="text-sm font-bold text-green-600">Very Safe</span>
                  </div>
                  <div className="text-xs font-medium text-center">Text Label</div>
                </div>
                
                <div className="border rounded-lg p-4 cursor-pointer hover:border-primary">
                  <div className="aspect-square rounded bg-gradient-to-t from-red-500 to-green-500 mb-2">
                  </div>
                  <div className="text-xs font-medium text-center">Color Scale</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium">Chart Type</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="border rounded-lg p-4 cursor-pointer hover:border-primary">
                  <div className="h-28 flex items-end space-x-2 justify-center mb-2">
                    <div className="w-6 bg-blue-500 rounded-t-md" style={{ height: '60%' }}></div>
                    <div className="w-6 bg-blue-500 rounded-t-md" style={{ height: '40%' }}></div>
                    <div className="w-6 bg-blue-500 rounded-t-md" style={{ height: '80%' }}></div>
                    <div className="w-6 bg-blue-500 rounded-t-md" style={{ height: '50%' }}></div>
                    <div className="w-6 bg-blue-500 rounded-t-md" style={{ height: '70%' }}></div>
                  </div>
                  <div className="text-xs font-medium text-center">Bar Chart</div>
                </div>
                
                <div className="border rounded-lg p-4 cursor-pointer hover:border-primary">
                  <div className="h-28 relative mb-2">
                    <svg viewBox="0 0 100 50" className="w-full h-full">
                      <path d="M0,40 Q20,10 40,30 Q60,50 80,15 L100,25" fill="none" stroke="blue" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="text-xs font-medium text-center">Line Chart</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium">Color Scheme</h4>
              
              <div className="grid grid-cols-4 gap-4">
                <div className="border rounded-lg p-2 cursor-pointer hover:border-primary">
                  <div className="flex space-x-1 mb-1">
                    <div className="h-4 w-full bg-red-500 rounded"></div>
                    <div className="h-4 w-full bg-yellow-500 rounded"></div>
                    <div className="h-4 w-full bg-green-500 rounded"></div>
                  </div>
                  <div className="text-xs font-medium text-center">Traffic Light</div>
                </div>
                
                <div className="border rounded-lg p-2 cursor-pointer hover:border-primary">
                  <div className="flex space-x-1 mb-1">
                    <div className="h-4 w-full bg-blue-700 rounded"></div>
                    <div className="h-4 w-full bg-blue-500 rounded"></div>
                    <div className="h-4 w-full bg-blue-300 rounded"></div>
                  </div>
                  <div className="text-xs font-medium text-center">Blue Scale</div>
                </div>
                
                <div className="border rounded-lg p-2 cursor-pointer hover:border-primary">
                  <div className="flex space-x-1 mb-1">
                    <div className="h-4 w-full bg-orange-500 rounded"></div>
                    <div className="h-4 w-full bg-purple-500 rounded"></div>
                    <div className="h-4 w-full bg-teal-500 rounded"></div>
                  </div>
                  <div className="text-xs font-medium text-center">Contrast</div>
                </div>
                
                <div className="border rounded-lg p-2 cursor-pointer hover:border-primary">
                  <div className="flex space-x-1 mb-1">
                    <div className="h-4 w-full bg-slate-700 rounded"></div>
                    <div className="h-4 w-full bg-slate-500 rounded"></div>
                    <div className="h-4 w-full bg-slate-300 rounded"></div>
                  </div>
                  <div className="text-xs font-medium text-center">Grayscale</div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 5: // Review & Create
        return (
          <div className="space-y-5">
            <div>
              <h4 className="font-medium mb-3">Metric Summary</h4>
              
              <div className="bg-muted/30 rounded-md p-4">
                <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                  <div>
                    <span className="text-sm text-muted-foreground">Metric Name:</span>
                    <div className="font-medium">{form.watch("name") || "Not specified"}</div>
                  </div>
                  
                  <div>
                    <span className="text-sm text-muted-foreground">Category:</span>
                    <div className="font-medium">{form.watch("category") || "Not specified"}</div>
                  </div>
                  
                  <div>
                    <span className="text-sm text-muted-foreground">Status:</span>
                    <div>
                      {form.watch("status") === "Active" ? (
                        <Badge className="bg-green-500">Active</Badge>
                      ) : (
                        <Badge className="bg-yellow-500">Draft</Badge>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-sm text-muted-foreground">Visibility:</span>
                    <div className="font-medium">{form.watch("visibility") || "Not specified"}</div>
                  </div>
                  
                  <div>
                    <span className="text-sm text-muted-foreground">Algorithm Type:</span>
                    <div className="font-medium">
                      {form.watch("algorithmType") === "simple" && "Simple Weighted Average"}
                      {form.watch("algorithmType") === "normalized" && "Normalized Score"}
                      {form.watch("algorithmType") === "ml" && "ML Model Output"}
                      {form.watch("algorithmType") === "custom" && "Custom Formula"}
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-sm text-muted-foreground">Score Range:</span>
                    <div className="font-medium">{form.watch("minScore")} to {form.watch("maxScore")}</div>
                  </div>
                </div>
                
                <div className="mt-4">
                  <span className="text-sm text-muted-foreground">Description:</span>
                  <div className="mt-1 text-sm">{form.watch("description") || "No description provided."}</div>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">Selected Data Sources</h4>
              <div className="border rounded-md p-3 text-sm">
                <div className="flex items-center justify-between py-1 border-b">
                  <span>Police Reports API</span>
                  <Badge className="bg-green-500">High Weight</Badge>
                </div>
                <div className="flex items-center justify-between py-1 border-b">
                  <span>Public Survey Data</span>
                  <Badge className="bg-yellow-500">Medium Weight</Badge>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span>Social Media Analysis</span>
                  <Badge className="bg-gray-400">Low Weight</Badge>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">Validation</h4>
              <div className="p-3 border rounded-md bg-green-50 border-green-200 text-green-800 flex items-center">
                <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
                <span>All required information is provided. Metric is ready to be created.</span>
              </div>
            </div>
            
            <div className="p-4 border rounded-md">
              <h4 className="font-medium mb-2">Sample Calculation</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Here's how your metric would be calculated with sample data.
              </p>
              
              <div className="bg-muted/30 p-3 rounded-md font-mono text-xs">
                <div>Police Reports API: <span className="font-medium">78</span> × <span className="text-primary">0.6</span> = <span className="font-medium">46.8</span></div>
                <div>Public Survey Data: <span className="font-medium">65</span> × <span className="text-primary">0.3</span> = <span className="font-medium">19.5</span></div>
                <div>Social Media Analysis: <span className="font-medium">52</span> × <span className="text-primary">0.1</span> = <span className="font-medium">5.2</span></div>
                <div className="mt-1 pt-1 border-t">
                  Final Score: <span className="font-medium">71.5</span> ⟶ <Badge className="bg-green-500">High Safety</Badge>
                </div>
              </div>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            {stepIcons[step]}
            <span className="ml-2">{stepTitles[step]}</span>
          </DialogTitle>
          <DialogDescription>
            Step {step + 1} of {totalSteps}: {stepTitles[step]}
          </DialogDescription>
        </DialogHeader>
        
        <StepIndicator currentStep={step} totalSteps={totalSteps} />
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {renderStepContent()}
          </form>
        </Form>
        
        <DialogFooter className="flex justify-between">
          <div>
            {step > 0 && (
              <Button 
                type="button" 
                variant="outline" 
                onClick={prevStep}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>
            )}
          </div>
          
          <div>
            {step < totalSteps - 1 ? (
              <Button type="button" onClick={nextStep}>
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button type="button" onClick={form.handleSubmit(onSubmit)}>
                <Save className="mr-2 h-4 w-4" />
                Create Metric
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
