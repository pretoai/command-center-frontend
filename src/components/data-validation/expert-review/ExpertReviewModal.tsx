
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { ExpertReviewModalProps, expertiseOptions } from './ExpertReviewTypes';
import { RequestForm } from './RequestForm';

export const ExpertReviewModal: React.FC<ExpertReviewModalProps> = ({
  itemId,
  dataType,
  isOpen,
  onClose
}) => {
  const [requestType, setRequestType] = useState('anomaly');
  const [urgency, setUrgency] = useState('medium');
  const [expertiseNeeded, setExpertiseNeeded] = useState('');
  const [description, setDescription] = useState('');
  
  const handleSubmit = () => {
    if (!expertiseNeeded) {
      toast({
        title: "Required Field Missing",
        description: "Please select the type of expertise needed",
        variant: "destructive"
      });
      return;
    }
    
    if (!description.trim()) {
      toast({
        title: "Required Field Missing",
        description: "Please provide a detailed description of the issue",
        variant: "destructive"
      });
      return;
    }
    
    // In a real app, this would send the request to the backend
    toast({
      title: "Expert Review Requested",
      description: `Request for ${expertiseOptions.find(o => o.value === expertiseNeeded)?.label} has been submitted`
    });
    
    onClose();
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Request Expert Review</DialogTitle>
          <DialogDescription>
            Submit this item for review by a subject matter expert
          </DialogDescription>
        </DialogHeader>
        
        <RequestForm 
          itemId={itemId}
          dataType={dataType}
          onSubmit={handleSubmit}
        />
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Submit Request</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
