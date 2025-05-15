
import React from 'react';
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface MetricCategoryBarProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export const MetricCategoryBar: React.FC<MetricCategoryBarProps> = ({
  activeCategory,
  onCategoryChange
}) => {
  const categories = [
    { id: 'all', name: 'All Metrics' },
    { id: 'Overall Safety', name: 'Overall Safety' },
    { id: 'Harassment Level', name: 'Harassment Level' },
    { id: 'Petty Crime', name: 'Petty Crime' },
    { id: 'Transportation Safety', name: 'Transportation Safety' },
    { id: 'Health & Medical', name: 'Health & Medical' },
    { id: 'Digital Safety', name: 'Digital Safety' },
    { id: 'Cultural Safety', name: 'Cultural Safety' }
  ];
  
  return (
    <div className="px-4 py-2 border-b overflow-x-auto">
      <Tabs 
        value={activeCategory} 
        onValueChange={onCategoryChange}
        className="w-full"
      >
        <TabsList className="w-full justify-start">
          {categories.map(category => (
            <TabsTrigger 
              key={category.id} 
              value={category.id}
              className="px-4"
            >
              {category.name}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  );
};
