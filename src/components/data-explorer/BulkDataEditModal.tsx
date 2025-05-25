
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Edit, 
  AlertTriangle, 
  Check, 
  X,
  FileText,
  Clock
} from "lucide-react";
import { toast } from "sonner";
import { DataPoint } from './DataExplorerLogic';

interface BulkDataEditModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedRecords: DataPoint[];
}

export const BulkDataEditModal: React.FC<BulkDataEditModalProps> = ({
  open,
  onOpenChange,
  selectedRecords
}) => {
  const [editField, setEditField] = useState('');
  const [newValue, setNewValue] = useState('');
  const [reason, setReason] = useState('');
  const [createBackup, setCreateBackup] = useState(true);
  const [notifyUsers, setNotifyUsers] = useState(false);
  const [validationPassed, setValidationPassed] = useState(false);

  const availableFields = [
    'value',
    'verified',
    'source',
    'metric',
    'city'
  ];

  const handleValidation = () => {
    // Simulate validation
    setTimeout(() => {
      setValidationPassed(true);
      toast.success("Validation passed for all selected records");
    }, 1000);
  };

  const handleSubmit = () => {
    if (!editField || !newValue) {
      toast.error("Please select a field and enter a new value");
      return;
    }

    if (!reason) {
      toast.error("Please provide a reason for this bulk edit");
      return;
    }

    // Simulate bulk edit
    toast.success(`Updated ${selectedRecords.length} records successfully`, {
      description: `Changed ${editField} to "${newValue}"`
    });
    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Bulk Data Edit</DialogTitle>
          <DialogDescription>
            Edit multiple data records at once. This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="border rounded-lg p-4 bg-muted/20">
            <div className="flex items-center space-x-2 mb-2">
              <FileText className="h-4 w-4" />
              <span className="font-medium">Selected Records</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex justify-between">
                <span>Total Records:</span>
                <Badge>{selectedRecords.length}</Badge>
              </div>
              <div className="flex justify-between">
                <span>Metrics:</span>
                <span>{new Set(selectedRecords.map(r => r.metric)).size}</span>
              </div>
              <div className="flex justify-between">
                <span>Cities:</span>
                <span>{new Set(selectedRecords.map(r => r.city)).size}</span>
              </div>
              <div className="flex justify-between">
                <span>Sources:</span>
                <span>{new Set(selectedRecords.map(r => r.source)).size}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Field to Edit</Label>
                <Select value={editField} onValueChange={setEditField}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select field" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableFields.map(field => (
                      <SelectItem key={field} value={field}>
                        {field.charAt(0).toUpperCase() + field.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>New Value</Label>
                {editField === 'verified' ? (
                  <Select value={newValue} onValueChange={setNewValue}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select value" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="true">Verified</SelectItem>
                      <SelectItem value="false">Unverified</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <Input 
                    value={newValue} 
                    onChange={(e) => setNewValue(e.target.value)}
                    placeholder="Enter new value"
                  />
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Reason for Change *</Label>
              <Textarea 
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Provide a detailed reason for this bulk edit..."
                rows={3}
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="backup"
                  checked={createBackup}
                  onCheckedChange={(checked) => setCreateBackup(checked as boolean)}
                />
                <Label htmlFor="backup" className="text-sm">
                  Create backup before editing
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="notify"
                  checked={notifyUsers}
                  onCheckedChange={(checked) => setNotifyUsers(checked as boolean)}
                />
                <Label htmlFor="notify" className="text-sm">
                  Notify relevant users of this change
                </Label>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Validation Checks</h4>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleValidation}
                disabled={!editField || !newValue}
              >
                <Check className="h-4 w-4 mr-2" />
                Run Validation
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                {validationPassed ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Clock className="h-4 w-4 text-muted-foreground" />
                )}
                <span className="text-sm">Data type validation</span>
              </div>
              <div className="flex items-center space-x-2">
                {validationPassed ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Clock className="h-4 w-4 text-muted-foreground" />
                )}
                <span className="text-sm">Business rule validation</span>
              </div>
              <div className="flex items-center space-x-2">
                {validationPassed ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Clock className="h-4 w-4 text-muted-foreground" />
                )}
                <span className="text-sm">Dependency validation</span>
              </div>
            </div>

            {editField && newValue && (
              <div className="border rounded-lg p-3 bg-yellow-50 border-yellow-200">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-800">Preview</span>
                </div>
                <p className="text-sm text-yellow-700 mt-1">
                  This will change <strong>{editField}</strong> to <strong>"{newValue}"</strong> for {selectedRecords.length} records.
                </p>
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit}
              disabled={!validationPassed || !editField || !newValue || !reason}
              className="bg-red-600 hover:bg-red-700"
            >
              <Edit className="h-4 w-4 mr-2" />
              Apply Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
