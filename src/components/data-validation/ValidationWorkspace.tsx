import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  MoreHorizontal,
  Eye,
  Edit,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Filter,
  Search,
  Copy,
  Download,
  Upload
} from "lucide-react";
import { ExpertReviewModal } from './expert-review/ExpertReviewModal';
import { AnomalyDetectionModal } from './AnomalyDetectionModal';
import { SourceReliabilityModal } from './SourceReliabilityModal';
import { DataImpactModal } from './DataImpactModal';
import { BatchValidationModal } from './BatchValidationModal';
import type { ValidationItem } from './types';

export type { ValidationItem };

export const ValidationWorkspace = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showExpertReview, setShowExpertReview] = useState(false);
  const [showAnomalyDetection, setShowAnomalyDetection] = useState(false);
  const [showSourceReliability, setShowSourceReliability] = useState(false);
  const [showDataImpact, setShowDataImpact] = useState(false);
  const [showBatchValidation, setShowBatchValidation] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedSourceId, setSelectedSourceId] = useState<string | null>(null);
  const [selectedValidationItem, setSelectedValidationItem] = useState<ValidationItem | null>(null);

  const [validationItems, setValidationItems] = useState<ValidationItem[]>([
    {
      id: '1',
      field: 'Street Lighting',
      value: 'Insufficient',
      expected: 'Sufficient',
      status: 'invalid',
      source: 'City Audit 2024',
      confidence: 95,
      lastUpdated: '2024-05-15T14:30:00Z',
      dataType: 'Infrastructure',
      location: 'Downtown, City Center',
      detectionTime: '2024-05-15T14:30:00Z',
      issueType: 'Quality Issue',
      severity: 'High',
      oldValue: 45,
      newValue: 75,
      assignedTo: 'John Smith'
    },
    {
      id: '2',
      field: 'Traffic Signal Timing',
      value: 'Suboptimal',
      expected: 'Optimal',
      status: 'anomaly',
      source: 'Traffic Sensor Data',
      confidence: 88,
      lastUpdated: '2024-05-15T15:45:00Z',
      dataType: 'Traffic',
      location: 'Main Street, Downtown',
      detectionTime: '2024-05-15T15:45:00Z',
      issueType: 'Performance Issue',
      severity: 'Medium',
      oldValue: 60,
      newValue: 80,
      assignedTo: 'Sarah Johnson'
    },
    {
      id: '3',
      field: 'Emergency Response Time',
      value: '5.2 minutes',
      expected: 'Under 4 minutes',
      status: 'invalid',
      source: 'Emergency Services API',
      confidence: 92,
      lastUpdated: '2024-05-15T16:00:00Z',
      dataType: 'Emergency Services',
      location: 'Citywide',
      detectionTime: '2024-05-15T16:00:00Z',
      issueType: 'Performance Issue',
      severity: 'High',
      oldValue: 312,
      newValue: 240,
      assignedTo: 'Mike Davis'
    },
    {
      id: '4',
      field: 'Crime Rate',
      value: 'Increased by 15%',
      expected: 'Stable or Decreased',
      status: 'anomaly',
      source: 'Police Department Data',
      confidence: 98,
      lastUpdated: '2024-05-15T16:15:00Z',
      dataType: 'Crime Statistics',
      location: 'North District',
      detectionTime: '2024-05-15T16:15:00Z',
      issueType: 'Trend Analysis',
      severity: 'Critical',
      oldValue: 100,
      newValue: 115,
      assignedTo: 'Lisa Wilson'
    },
    {
      id: '5',
      field: 'Public Transportation Accidents',
      value: '3 incidents',
      expected: '0 incidents',
      status: 'invalid',
      source: 'Transportation Authority',
      confidence: 90,
      lastUpdated: '2024-05-15T16:30:00Z',
      dataType: 'Transportation',
      location: 'Metro Line 1',
      detectionTime: '2024-05-15T16:30:00Z',
      issueType: 'Safety Incident',
      severity: 'High',
      oldValue: 0,
      newValue: 3,
      assignedTo: 'Tom Brown'
    },
    {
      id: '6',
      field: 'Air Quality Index',
      value: '75 (Moderate)',
      expected: 'Under 50 (Good)',
      status: 'pending',
      source: 'Environmental Monitoring',
      confidence: 85,
      lastUpdated: '2024-05-15T16:45:00Z',
      dataType: 'Environmental',
      location: 'Industrial Zone',
      detectionTime: '2024-05-15T16:45:00Z',
      issueType: 'Quality Measurement',
      severity: 'Medium',
      oldValue: 50,
      newValue: 75,
      assignedTo: null
    },
    {
      id: '7',
      field: 'Water Quality',
      value: 'Contaminants detected',
      expected: 'No contaminants',
      status: 'invalid',
      source: 'Water Treatment Plant',
      confidence: 93,
      lastUpdated: '2024-05-15T17:00:00Z',
      dataType: 'Environmental',
      location: 'Water District 3',
      detectionTime: '2024-05-15T17:00:00Z',
      issueType: 'Contamination',
      severity: 'Critical',
      oldValue: 0,
      newValue: 5,
      assignedTo: 'Anna Garcia'
    },
    {
      id: '8',
      field: 'Road Conditions',
      value: 'Potholes and cracks',
      expected: 'Good condition',
      status: 'invalid',
      source: 'Infrastructure Survey',
      confidence: 89,
      lastUpdated: '2024-05-15T17:15:00Z',
      dataType: 'Infrastructure',
      location: 'Highway 101',
      detectionTime: '2024-05-15T17:15:00Z',
      issueType: 'Maintenance Issue',
      severity: 'Medium',
      oldValue: 85,
      newValue: 60,
      assignedTo: 'Carlos Rodriguez'
    },
    {
      id: '9',
      field: 'Sidewalk Maintenance',
      value: 'Damaged and uneven',
      expected: 'Well-maintained',
      status: 'invalid',
      source: 'Public Works Department',
      confidence: 91,
      lastUpdated: '2024-05-15T17:30:00Z',
      dataType: 'Infrastructure',
      location: 'Residential Area A',
      detectionTime: '2024-05-15T17:30:00Z',
      issueType: 'Maintenance Issue',
      severity: 'Low',
      oldValue: 70,
      newValue: 45,
      assignedTo: 'Emma Thompson'
    },
    {
      id: '10',
      field: 'Park Safety',
      value: 'Reports of incidents',
      expected: 'Safe environment',
      status: 'anomaly',
      source: 'Community Feedback',
      confidence: 87,
      lastUpdated: '2024-05-15T17:45:00Z',
      dataType: 'Safety',
      location: 'Central Park',
      detectionTime: '2024-05-15T17:45:00Z',
      issueType: 'Safety Concern',
      severity: 'Medium',
      oldValue: 90,
      newValue: 65,
      assignedTo: 'David Lee'
    }
  ]);

  const handleItemSelect = (itemId: string, isSelected: boolean) => {
    if (isSelected) {
      setSelectedItems([...selectedItems, itemId]);
    } else {
      setSelectedItems(selectedItems.filter(id => id !== itemId));
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedItems(validationItems.map(item => item.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleExpertReview = (itemId: string) => {
    setSelectedItemId(itemId);
    setShowExpertReview(true);
  };

  const handleAnomalyDetection = (itemId: string) => {
    setSelectedItemId(itemId);
    setShowAnomalyDetection(true);
  };

  const handleSourceReliability = (source: string) => {
    setSelectedSourceId(source);
    setShowSourceReliability(true);
  };

  const handleDataImpact = (item: ValidationItem) => {
    setSelectedValidationItem(item);
    setShowDataImpact(true);
  };

  const handleBatchValidation = () => {
    if (selectedItems.length === 0) {
      alert('Please select items for batch validation.');
      return;
    }
    setShowBatchValidation(true);
  };

  const filteredItems = validationItems.filter(item =>
    item.field.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.value.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.source.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const allSelected = validationItems.length > 0 && selectedItems.length === validationItems.length;
  const someSelected = selectedItems.length > 0 && selectedItems.length < validationItems.length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-gray-100 text-gray-800';
      case 'valid': return 'bg-green-100 text-green-800';
      case 'invalid': return 'bg-red-100 text-red-800';
      case 'anomaly': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Data Validation Workspace</h1>
          <p className="text-muted-foreground">
            Identify and resolve data inconsistencies
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Import Data
          </Button>
          <Button variant="secondary">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-80"
            />
          </div>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          {selectedItems.length > 0 && (
            <Button onClick={handleBatchValidation}>
              Validate Batch
            </Button>
          )}
        </div>
        <Button variant="destructive">
          Resolve All Anomalies
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Validation Items</CardTitle>
          <CardDescription>Review and resolve data inconsistencies</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={allSelected}
                    onCheckedChange={handleSelectAll}
                    ref={(el) => {
                      if (el) {
                        (el as any).indeterminate = someSelected;
                      }
                    }}
                  />
                </TableHead>
                <TableHead>Field</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Expected</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead className="w-16">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedItems.includes(item.id)}
                      onCheckedChange={(checked) => handleItemSelect(item.id, checked as boolean)}
                    />
                  </TableCell>
                  <TableCell>{item.field}</TableCell>
                  <TableCell>{item.value}</TableCell>
                  <TableCell>{item.expected}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(item.status)}>
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{item.source}</TableCell>
                  <TableCell>{item.confidence}%</TableCell>
                  <TableCell>{item.lastUpdated}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleExpertReview(item.id)}>
                          <Edit className="h-4 w-4 mr-2" />
                          Expert Review
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAnomalyDetection(item.id)}>
                          <AlertTriangle className="h-4 w-4 mr-2" />
                          Detect Anomaly
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleSourceReliability(item.source)}>
                          <Copy className="h-4 w-4 mr-2" />
                          Source Reliability
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDataImpact(item)}>
                          <Eye className="h-4 w-4 mr-2" />
                          Data Impact
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Modals */}
      <ExpertReviewModal
        isOpen={showExpertReview}
        onClose={() => setShowExpertReview(false)}
        itemId={selectedItemId || ''}
        dataType="safety-metric"
      />

      <AnomalyDetectionModal
        isOpen={showAnomalyDetection}
        onClose={() => setShowAnomalyDetection(false)}
        itemId={selectedItemId || ''}
      />

      <SourceReliabilityModal
        isOpen={showSourceReliability}
        onClose={() => setShowSourceReliability(false)}
        source={selectedSourceId || ''}
      />

      <DataImpactModal
        isOpen={showDataImpact}
        onClose={() => setShowDataImpact(false)}
        dataType={selectedValidationItem?.dataType || ''}
        location={selectedValidationItem?.location || ''}
        oldValue={selectedValidationItem?.oldValue}
        newValue={selectedValidationItem?.newValue}
      />

      <BatchValidationModal
        isOpen={showBatchValidation}
        onClose={() => setShowBatchValidation(false)}
        selectedItems={selectedItems}
        onBatchComplete={() => {
          setShowBatchValidation(false);
          setSelectedItems([]);
        }}
      />
    </div>
  );
};
