
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ValidationQueue } from './ValidationQueue';
import { ValidationItem } from './types';

interface ValidationBoardProps {
  validationItems: ValidationItem[];
  onStatusChange: (itemId: string, newStatus: ValidationItem['status']) => void;
}

export const ValidationBoard: React.FC<ValidationBoardProps> = ({ validationItems, onStatusChange }) => {

  const newItems = validationItems.filter(item => item.status === 'pending');
  const inReviewItems = validationItems.filter(item => item.status === 'in-review');
  const needsMoreDataItems = validationItems.filter(item => item.status === 'needs-more-data');
  const validatedItems = validationItems.filter(item => item.status === 'validated');
  const rejectedItems = validationItems.filter(item => item.status === 'rejected');

  const handleSelectItem = (item: ValidationItem) => {
    console.log('Selected item:', item);
  };

  const handleAssign = (itemId: string, assignee: string) => {
    console.log('Assigning item:', itemId, 'to:', assignee);
  };

  return (
    <div className="grid grid-cols-5 gap-4">
      <Card>
        <CardHeader>
          <CardTitle>New</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[450px] w-full">
            <ValidationQueue 
              items={newItems} 
              searchQuery=""
              onSelectItem={handleSelectItem}
              onStatusChange={onStatusChange}
              onAssign={handleAssign}
            />
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>In Review</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[450px] w-full">
            <ValidationQueue 
              items={inReviewItems} 
              searchQuery=""
              onSelectItem={handleSelectItem}
              onStatusChange={onStatusChange}
              onAssign={handleAssign}
            />
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Needs More Data</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[450px] w-full">
            <ValidationQueue 
              items={needsMoreDataItems} 
              searchQuery=""
              onSelectItem={handleSelectItem}
              onStatusChange={onStatusChange}
              onAssign={handleAssign}
            />
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Validated</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[450px] w-full">
            <ValidationQueue 
              items={validatedItems} 
              searchQuery=""
              onSelectItem={handleSelectItem}
              onStatusChange={onStatusChange}
              onAssign={handleAssign}
            />
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Rejected</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[450px] w-full">
            <ValidationQueue 
              items={rejectedItems} 
              searchQuery=""
              onSelectItem={handleSelectItem}
              onStatusChange={onStatusChange}
              onAssign={handleAssign}
            />
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};
