
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AlertCircle, AlertTriangle, AlertOctagon, MoreHorizontal } from "lucide-react";
import { ValidationItem } from './ValidationWorkspace';
import { DragDropContext, Draggable, Droppable, DropResult } from '@hello-pangea/dnd';

interface ValidationBoardProps {
  items: ValidationItem[];
  searchQuery: string;
  onSelectItem: (item: ValidationItem) => void;
  onStatusChange: (itemId: string, newStatus: ValidationItem['status']) => void;
}

export const ValidationBoard: React.FC<ValidationBoardProps> = ({
  items,
  searchQuery,
  onSelectItem,
  onStatusChange
}) => {
  // Filter items based on search query
  const filteredItems = items.filter(item => 
    !searchQuery || 
    item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.dataType.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.issueType.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Group items by status
  const columns = {
    'New': filteredItems.filter(item => item.status === 'New'),
    'In Review': filteredItems.filter(item => item.status === 'In Review'),
    'Needs More Data': filteredItems.filter(item => item.status === 'Needs More Data'),
    'Validated': filteredItems.filter(item => item.status === 'Validated'),
    'Rejected': filteredItems.filter(item => item.status === 'Rejected')
  };
  
  const handleDragEnd = (result: DropResult) => {
    const { source, destination } = result;
    
    // Dropped outside a droppable area
    if (!destination) return;
    
    // No movement
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) return;
    
    // Get the moved item
    const sourceStatus = source.droppableId as ValidationItem['status'];
    const destinationStatus = destination.droppableId as ValidationItem['status'];
    const movedItemId = columns[sourceStatus][source.index].id;
    
    // Update the item's status
    if (sourceStatus !== destinationStatus) {
      onStatusChange(movedItemId, destinationStatus);
    }
  };
  
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return <AlertOctagon className="h-4 w-4 text-red-500" />;
      case 'High':
        return <AlertCircle className="h-4 w-4 text-orange-500" />;
      case 'Medium':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'Low':
        return <AlertCircle className="h-4 w-4 text-blue-500" />;
      default:
        return null;
    }
  };
  
  const getColumnStyle = (status: string) => {
    switch (status) {
      case 'New': return 'border-t-blue-500';
      case 'In Review': return 'border-t-yellow-500';
      case 'Needs More Data': return 'border-t-purple-500';
      case 'Validated': return 'border-t-green-500';
      case 'Rejected': return 'border-t-red-500';
      default: return '';
    }
  };

  return (
    <div className="p-4 h-full overflow-hidden">
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-5 gap-4 h-full">
          {Object.entries(columns).map(([status, statusItems]) => (
            <div key={status} className="flex flex-col h-full">
              <div className={`bg-card border-t-4 ${getColumnStyle(status)} rounded-t-lg p-3 mb-2 flex items-center justify-between`}>
                <h3 className="font-medium text-sm">{status}</h3>
                <Badge className="bg-muted text-muted-foreground">{statusItems.length}</Badge>
              </div>
              
              <Droppable droppableId={status}>
                {(provided) => (
                  <ScrollArea className="flex-1 border rounded-lg">
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className="p-2 min-h-[200px]"
                    >
                      {statusItems.map((item, index) => (
                        <Draggable key={item.id} draggableId={item.id} index={index}>
                          {(provided) => (
                            <Card
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="mb-3 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                              onClick={() => onSelectItem(item)}
                            >
                              <CardHeader className="p-3 pb-0 flex flex-row items-start justify-between">
                                <div className="flex items-center gap-2">
                                  {getSeverityIcon(item.severity)}
                                  <CardTitle className="text-sm font-medium">
                                    {item.dataType}
                                  </CardTitle>
                                </div>
                                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                  <MoreHorizontal className="h-3 w-3" />
                                </Button>
                              </CardHeader>
                              <CardContent className="p-3 pt-2">
                                <div className="text-xs text-muted-foreground mb-2 truncate">
                                  {item.location}
                                </div>
                                <div className="text-xs mb-3 line-clamp-2">
                                  {item.description}
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                  <Badge variant="outline" className="text-[10px] h-5">
                                    {item.issueType}
                                  </Badge>
                                  
                                  {item.assignedTo ? (
                                    <Avatar className="h-5 w-5">
                                      <AvatarFallback className="text-[10px] bg-primary text-primary-foreground">
                                        {item.assignedTo.split(' ').map(name => name.charAt(0)).join('')}
                                      </AvatarFallback>
                                    </Avatar>
                                  ) : null}
                                </div>
                              </CardContent>
                            </Card>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                      
                      {statusItems.length === 0 && (
                        <div className="h-20 flex items-center justify-center text-xs text-muted-foreground">
                          No items
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
};
