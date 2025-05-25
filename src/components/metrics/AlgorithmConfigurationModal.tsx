
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Code, Play, Save, Settings, Zap } from "lucide-react";

interface AlgorithmConfigurationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  metricId: string;
  metricName: string;
}

export const AlgorithmConfigurationModal: React.FC<AlgorithmConfigurationModalProps> = ({
  open,
  onOpenChange,
  metricId,
  metricName
}) => {
  const [algorithm, setAlgorithm] = useState({
    type: 'weighted_average',
    weights: { primary: 0.6, secondary: 0.3, tertiary: 0.1 },
    threshold: 75,
    smoothing: true,
    outlierDetection: true,
    formula: 'weighted_average(crime_rate * 0.4, harassment_rate * 0.3, emergency_response * 0.3)',
    parameters: {
      lookbackPeriod: 30,
      confidenceInterval: 95,
      seasonalAdjustment: false
    }
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Algorithm Configuration - {metricName}
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="basic" className="flex-1">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="basic">Basic Settings</TabsTrigger>
            <TabsTrigger value="weights">Weights & Factors</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
            <TabsTrigger value="formula">Formula Editor</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[60vh] mt-4">
            <TabsContent value="basic" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Algorithm Type</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Calculation Method</Label>
                    <Select value={algorithm.type} onValueChange={(value) => 
                      setAlgorithm(prev => ({ ...prev, type: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="weighted_average">Weighted Average</SelectItem>
                        <SelectItem value="linear_regression">Linear Regression</SelectItem>
                        <SelectItem value="exponential_smoothing">Exponential Smoothing</SelectItem>
                        <SelectItem value="composite_index">Composite Index</SelectItem>
                        <SelectItem value="neural_network">Neural Network</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Confidence Threshold</Label>
                    <div className="flex items-center space-x-4">
                      <Slider
                        value={[algorithm.threshold]}
                        onValueChange={([value]) => 
                          setAlgorithm(prev => ({ ...prev, threshold: value }))
                        }
                        max={100}
                        step={1}
                        className="flex-1"
                      />
                      <span className="w-12 text-sm">{algorithm.threshold}%</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={algorithm.smoothing}
                        onCheckedChange={(checked) => 
                          setAlgorithm(prev => ({ ...prev, smoothing: checked }))
                        }
                      />
                      <Label>Data Smoothing</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={algorithm.outlierDetection}
                        onCheckedChange={(checked) => 
                          setAlgorithm(prev => ({ ...prev, outlierDetection: checked }))
                        }
                      />
                      <Label>Outlier Detection</Label>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="weights" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Factor Weights</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label>Primary Factor Weight</Label>
                    <div className="flex items-center space-x-4">
                      <Slider
                        value={[algorithm.weights.primary * 100]}
                        onValueChange={([value]) => 
                          setAlgorithm(prev => ({ 
                            ...prev, 
                            weights: { ...prev.weights, primary: value / 100 }
                          }))
                        }
                        max={100}
                        step={1}
                        className="flex-1"
                      />
                      <span className="w-12 text-sm">{Math.round(algorithm.weights.primary * 100)}%</span>
                    </div>
                  </div>

                  <div>
                    <Label>Secondary Factor Weight</Label>
                    <div className="flex items-center space-x-4">
                      <Slider
                        value={[algorithm.weights.secondary * 100]}
                        onValueChange={([value]) => 
                          setAlgorithm(prev => ({ 
                            ...prev, 
                            weights: { ...prev.weights, secondary: value / 100 }
                          }))
                        }
                        max={100}
                        step={1}
                        className="flex-1"
                      />
                      <span className="w-12 text-sm">{Math.round(algorithm.weights.secondary * 100)}%</span>
                    </div>
                  </div>

                  <div>
                    <Label>Tertiary Factor Weight</Label>
                    <div className="flex items-center space-x-4">
                      <Slider
                        value={[algorithm.weights.tertiary * 100]}
                        onValueChange={([value]) => 
                          setAlgorithm(prev => ({ 
                            ...prev, 
                            weights: { ...prev.weights, tertiary: value / 100 }
                          }))
                        }
                        max={100}
                        step={1}
                        className="flex-1"
                      />
                      <span className="w-12 text-sm">{Math.round(algorithm.weights.tertiary * 100)}%</span>
                    </div>
                  </div>

                  <div className="p-3 bg-muted rounded-lg">
                    <div className="text-sm font-medium mb-2">Weight Distribution</div>
                    <div className="flex gap-2">
                      <Badge variant="outline">Primary: {Math.round(algorithm.weights.primary * 100)}%</Badge>
                      <Badge variant="outline">Secondary: {Math.round(algorithm.weights.secondary * 100)}%</Badge>
                      <Badge variant="outline">Tertiary: {Math.round(algorithm.weights.tertiary * 100)}%</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="advanced" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Advanced Parameters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Lookback Period (days)</Label>
                    <Input
                      type="number"
                      value={algorithm.parameters.lookbackPeriod}
                      onChange={(e) => 
                        setAlgorithm(prev => ({
                          ...prev,
                          parameters: { ...prev.parameters, lookbackPeriod: parseInt(e.target.value) }
                        }))
                      }
                    />
                  </div>

                  <div>
                    <Label>Confidence Interval (%)</Label>
                    <Select 
                      value={algorithm.parameters.confidenceInterval.toString()}
                      onValueChange={(value) => 
                        setAlgorithm(prev => ({
                          ...prev,
                          parameters: { ...prev.parameters, confidenceInterval: parseInt(value) }
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="90">90%</SelectItem>
                        <SelectItem value="95">95%</SelectItem>
                        <SelectItem value="99">99%</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={algorithm.parameters.seasonalAdjustment}
                      onCheckedChange={(checked) => 
                        setAlgorithm(prev => ({
                          ...prev,
                          parameters: { ...prev.parameters, seasonalAdjustment: checked }
                        }))
                      }
                    />
                    <Label>Seasonal Adjustment</Label>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="formula" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="h-4 w-4" />
                    Formula Editor
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Custom Formula</Label>
                    <Textarea
                      value={algorithm.formula}
                      onChange={(e) => setAlgorithm(prev => ({ ...prev, formula: e.target.value }))}
                      placeholder="Enter your custom formula..."
                      className="font-mono"
                      rows={6}
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Play className="h-4 w-4 mr-2" />
                      Test Formula
                    </Button>
                    <Button variant="outline" size="sm">
                      <Zap className="h-4 w-4 mr-2" />
                      Validate Syntax
                    </Button>
                  </div>

                  <div className="p-3 bg-muted rounded-lg">
                    <div className="text-sm font-medium mb-2">Available Functions</div>
                    <div className="text-xs space-y-1">
                      <div><code>weighted_average(values, weights)</code> - Calculate weighted average</div>
                      <div><code>normalize(value, min, max)</code> - Normalize value to 0-100 scale</div>
                      <div><code>smooth(values, window)</code> - Apply smoothing filter</div>
                      <div><code>outliers(values, threshold)</code> - Remove outliers</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </ScrollArea>
        </Tabs>

        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button>
            <Save className="h-4 w-4 mr-2" />
            Save Configuration
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
