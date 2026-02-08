import { useRef, useState, useEffect } from 'react';
import { locations } from '../game/locations';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SceneViewerProps {
  location: string;
}

export default function SceneViewer({ location }: SceneViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [panOffset, setPanOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startOffset, setStartOffset] = useState(0);

  const currentLocation = locations.find(loc => loc.id === location);
  const maxPan = 400; // Maximum pan distance in pixels

  useEffect(() => {
    // Reset pan when location changes
    setPanOffset(0);
  }, [location]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setStartOffset(panOffset);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX;
    const newOffset = Math.max(-maxPan, Math.min(maxPan, startOffset + deltaX));
    setPanOffset(newOffset);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setStartOffset(panOffset);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - startX;
    const newOffset = Math.max(-maxPan, Math.min(maxPan, startOffset + deltaX));
    setPanOffset(newOffset);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      setPanOffset(prev => Math.min(maxPan, prev + 50));
    } else if (e.key === 'ArrowRight') {
      setPanOffset(prev => Math.max(-maxPan, prev - 50));
    }
  };

  const panLeft = () => {
    setPanOffset(prev => Math.min(maxPan, prev + 100));
  };

  const panRight = () => {
    setPanOffset(prev => Math.max(-maxPan, prev - 100));
  };

  if (!currentLocation) return null;

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-foreground mb-2">{currentLocation.name}</h3>
        <p className="text-muted-foreground">{currentLocation.visualCues}</p>
      </div>

      <div 
        ref={containerRef}
        className="relative w-full h-[400px] md:h-[500px] overflow-hidden rounded-2xl shadow-xl border-4 border-primary/20 cursor-grab active:cursor-grabbing focus:outline-none focus:ring-4 focus:ring-primary/50"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="img"
        aria-label={`Panoramic view of ${currentLocation.name}. ${currentLocation.visualCues}. Use arrow keys or drag to pan the scene.`}
      >
        <img
          src={currentLocation.sceneAsset}
          alt={`First-person view from a Chihuahua's perspective at ${currentLocation.name}`}
          className="absolute h-full w-auto object-cover transition-transform duration-100 select-none"
          style={{
            transform: `translateX(${panOffset}px)`,
            left: '50%',
            marginLeft: '-50%'
          }}
          draggable={false}
        />

        {/* Pan controls */}
        <div className="absolute inset-y-0 left-0 flex items-center p-4">
          <Button
            onClick={panLeft}
            variant="secondary"
            size="icon"
            className="rounded-full shadow-lg opacity-70 hover:opacity-100"
            aria-label="Pan scene left"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
        </div>
        <div className="absolute inset-y-0 right-0 flex items-center p-4">
          <Button
            onClick={panRight}
            variant="secondary"
            size="icon"
            className="rounded-full shadow-lg opacity-70 hover:opacity-100"
            aria-label="Pan scene right"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>

        {/* Instructions overlay */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-muted-foreground">
          Drag to look around • Use ← → keys
        </div>
      </div>
    </div>
  );
}
