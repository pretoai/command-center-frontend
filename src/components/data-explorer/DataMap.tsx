
import React, { useRef, useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Layers, Download, ZoomIn, ZoomOut } from "lucide-react";
import { DataPoint } from './DataExplorerLogic';

interface DataMapProps {
  data: DataPoint[];
  loading: boolean;
}

export const DataMap: React.FC<DataMapProps> = ({ data, loading }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [mapInitialized, setMapInitialized] = useState(false);
  const [zoom, setZoom] = useState(2);

  useEffect(() => {
    if (!mapContainerRef.current || mapInitialized || loading) return;

    // Create canvas for map rendering
    const canvas = document.createElement('canvas');
    canvas.width = mapContainerRef.current.offsetWidth;
    canvas.height = mapContainerRef.current.offsetHeight;
    canvas.className = 'absolute inset-0 w-full h-full';
    
    // Clear any existing canvas
    const existingCanvas = mapContainerRef.current.querySelector('canvas');
    if (existingCanvas) {
      mapContainerRef.current.removeChild(existingCanvas);
    }
    
    mapContainerRef.current.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Draw world map background
    ctx.fillStyle = '#F1F5F9';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw simple world outline
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1;
    
    // Draw simplified continents
    ctx.fillStyle = '#E2E8F0';
    
    // North America
    ctx.beginPath();
    ctx.ellipse(canvas.width * 0.2, canvas.height * 0.35, 100, 80, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Europe/Africa
    ctx.beginPath();
    ctx.ellipse(canvas.width * 0.5, canvas.height * 0.45, 90, 110, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Asia/Australia
    ctx.beginPath();
    ctx.ellipse(canvas.width * 0.75, canvas.height * 0.4, 120, 90, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Plot data points
    data.forEach(point => {
      // Convert lat/lng to canvas coordinates
      const x = ((point.longitude + 180) / 360) * canvas.width;
      const y = ((90 - point.latitude) / 180) * canvas.height;
      
      // Color based on value
      const intensity = Math.min(point.value / 100, 1);
      const color = `rgba(${255 * (1 - intensity)}, ${255 * intensity}, 0, 0.8)`;
      
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 8 + zoom, 0, Math.PI * 2);
      ctx.fill();
      
      // Add border
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
    
    setMapInitialized(true);
  }, [data, loading, mapInitialized, zoom]);

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 1, 8));
    setMapInitialized(false);
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 1, 1));
    setMapInitialized(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-sm text-muted-foreground">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <h3 className="font-medium">Geographic Visualization</h3>
          <Badge variant="outline">{data.length} data points</Badge>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Layers className="h-4 w-4 mr-2" />
            Layers
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Map
          </Button>
        </div>
      </div>
      
      <div className="flex-1 relative">
        <div ref={mapContainerRef} className="w-full h-full bg-slate-100 relative">
          {/* Map controls */}
          <div className="absolute top-4 right-4 flex flex-col space-y-2 z-10">
            <Button variant="secondary" size="icon" onClick={handleZoomIn}>
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="secondary" size="icon" onClick={handleZoomOut}>
              <ZoomOut className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-background/90 p-3 rounded-md shadow-md z-10">
            <h4 className="text-xs font-medium mb-2">Data Point Values</h4>
            <div className="space-y-1">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                <span className="text-xs">Low (0-40)</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                <span className="text-xs">Medium (40-70)</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                <span className="text-xs">High (70-100)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
