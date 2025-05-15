
import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { Label } from "@/components/ui/label";

interface RelatedItemsProps {
  relatedItems: string[];
  setRelatedItems: React.Dispatch<React.SetStateAction<string[]>>;
}

export const RelatedItems: React.FC<RelatedItemsProps> = ({
  relatedItems,
  setRelatedItems,
}) => {
  const [relatedItemInput, setRelatedItemInput] = useState('');

  const addRelatedItem = () => {
    if (relatedItemInput && !relatedItems.includes(relatedItemInput)) {
      setRelatedItems(prev => [...prev, relatedItemInput]);
      setRelatedItemInput('');
    }
  };

  const removeRelatedItem = (item: string) => {
    setRelatedItems(prev => prev.filter(i => i !== item));
  };

  return (
    <div>
      <Label>Related Items</Label>
      <div className="flex mt-1 mb-2">
        <Input 
          value={relatedItemInput}
          onChange={(e) => setRelatedItemInput(e.target.value)}
          placeholder="Enter item ID (e.g., VAL-1002)"
          className="flex-1"
        />
        <Button onClick={addRelatedItem} type="button" className="ml-2">Add</Button>
      </div>
      {relatedItems.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {relatedItems.map(item => (
            <Badge key={item} className="flex items-center gap-1 px-2 py-1">
              {item}
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-4 w-4 p-0 ml-1" 
                onClick={() => removeRelatedItem(item)}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
};
