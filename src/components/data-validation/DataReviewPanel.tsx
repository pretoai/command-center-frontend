import React from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
} from "lucide-react";
import { ValidationItem } from './types';

interface DataReviewPanelProps {
  isOpen: boolean;
  onClose: () => void;
  item: ValidationItem;
  onUpdateStatus: (status: ValidationItem['status']) => void;
}

export const DataReviewPanel: React.FC<DataReviewPanelProps> = ({ isOpen, onClose, item, onUpdateStatus }) => {

  const handleApprove = () => {
    onUpdateStatus('validated');
    onClose();
  };

  const handleReject = () => {
    onUpdateStatus('rejected');
    onClose();
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Data Review</AlertDialogTitle>
          <AlertDialogDescription>
            Review and update the details for this data item.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="field" className="text-right">
              Field
            </Label>
            <Input type="text" id="field" value={item.field} className="col-span-3" disabled />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="value" className="text-right">
              Value
            </Label>
            <Input type="text" id="value" value={item.value} className="col-span-3" disabled />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="expected" className="text-right">
              Expected
            </Label>
            <Input type="text" id="expected" value={item.expected} className="col-span-3" disabled />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="source" className="text-right">
              Source
            </Label>
            <Input type="text" id="source" value={item.source} className="col-span-3" disabled />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="confidence" className="text-right">
              Confidence
            </Label>
            <Input type="text" id="confidence" value={`${item.confidence}%`} className="col-span-3" disabled />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="lastUpdated" className="text-right">
              Last Updated
            </Label>
            <Input type="text" id="lastUpdated" value={item.lastUpdated} className="col-span-3" disabled />
          </div>
          {item.status === 'pending' && (
            <div className="text-blue-600">
              <Eye className="h-4 w-4 mr-1" />
              Pending Review
            </div>
          )}

          {item.status === 'in-review' && (
            <div className="text-amber-600">
              <AlertTriangle className="h-4 w-4 mr-1" />
              Assigned to: {item.assignedTo || 'Unassigned'}
            </div>
          )}

          {(item.status === 'validated' || item.status === 'rejected') && (
            <div className="text-green-600">
              <CheckCircle className="h-4 w-4 mr-1" />
              Reviewed by: {item.assignedTo || 'Unknown'}
            </div>
          )}
        </div>
        <AlertDialogFooter>
          {item.status === 'pending' && (
            <>
              <AlertDialogAction onClick={handleApprove}>Approve</AlertDialogAction>
              <AlertDialogAction onClick={handleReject}>Reject</AlertDialogAction>
              <AlertDialogAction onClick={() => onUpdateStatus('in-review')}>Assign to Review</AlertDialogAction>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
            </>
          )}
          {item.status === 'in-review' && (
            <>
              <AlertDialogAction onClick={handleApprove}>Approve</AlertDialogAction>
              <AlertDialogAction onClick={handleReject}>Reject</AlertDialogAction>
              <RequestMoreDataDialog onUpdateStatus={onUpdateStatus} onClose={onClose} />
              <AlertDialogCancel>Cancel</AlertDialogCancel>
            </>
          )}
          {(item.status === 'validated' || item.status === 'rejected') && (
            <AlertDialogCancel>Close</AlertDialogCancel>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

interface RequestMoreDataDialogProps {
  onUpdateStatus: (status: ValidationItem['status']) => void;
  onClose: () => void;
}

const RequestMoreDataDialog: React.FC<RequestMoreDataDialogProps> = ({ onUpdateStatus, onClose }) => {
  const [requestDetails, setRequestDetails] = React.useState('');

  const handleSubmitRequest = () => {
    onUpdateStatus('needs-more-data');
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Request More Data</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Request More Data</AlertDialogTitle>
          <AlertDialogDescription>
            Enter the details of the data you need.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="requestDetails" className="text-right">
              Request Details
            </Label>
            <Textarea
              id="requestDetails"
              value={requestDetails}
              onChange={(e) => setRequestDetails(e.target.value)}
              className="col-span-3"
              placeholder="Enter details of the data you need..."
            />
          </div>
        </div>
        <AlertDialogFooter>
          <AlertDialogAction onClick={handleSubmitRequest}>Submit Request</AlertDialogAction>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
