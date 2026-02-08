import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { locations } from '../game/locations';
import { MapPin } from 'lucide-react';

interface MapSelectorProps {
  currentLocation: string;
  onSelectLocation: (locationId: string) => void;
  disabled?: boolean;
}

export default function MapSelector({ currentLocation, onSelectLocation, disabled }: MapSelectorProps) {
  return (
    <div className="space-y-8">
      <div className="relative w-full max-w-5xl mx-auto">
        <img 
          src="/assets/generated/na-map.dim_1600x900.png" 
          alt="Stylized map of North America showing pet-friendly locations across USA, Canada, and Mexico"
          className="w-full h-auto rounded-2xl shadow-lg"
        />
        
        {/* Location markers overlay */}
        <div className="absolute inset-0">
          {locations.map((location) => (
            <button
              key={location.id}
              onClick={() => !disabled && onSelectLocation(location.id)}
              disabled={disabled}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all ${
                currentLocation === location.id 
                  ? 'scale-125 z-10' 
                  : 'hover:scale-110'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              style={{ left: location.mapPosition.x, top: location.mapPosition.y }}
              aria-label={`Travel to ${location.name}`}
            >
              <div className={`relative ${currentLocation === location.id ? 'animate-pulse' : ''}`}>
                <MapPin 
                  className={`w-8 h-8 ${
                    currentLocation === location.id 
                      ? 'text-primary fill-primary' 
                      : 'text-destructive fill-destructive'
                  }`}
                />
                {currentLocation === location.id && (
                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-semibold">
                    You are here
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Location cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {locations.map((location) => (
          <Card 
            key={location.id}
            className={`transition-all ${
              currentLocation === location.id 
                ? 'ring-2 ring-primary shadow-lg' 
                : 'hover:shadow-md'
            }`}
          >
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{location.name}</h3>
                  <p className="text-sm text-muted-foreground">{location.region}</p>
                </div>
                {currentLocation === location.id && (
                  <span className="text-2xl">📍</span>
                )}
              </div>
              
              <p className="text-sm text-muted-foreground">{location.description}</p>
              
              <div className="pt-2 border-t border-border">
                <p className="text-xs font-semibold text-primary mb-1">Hidden Collectible:</p>
                <p className="text-sm">{location.hiddenCollectible}</p>
              </div>

              <Button
                onClick={() => onSelectLocation(location.id)}
                disabled={disabled || currentLocation === location.id}
                className="w-full"
                variant={currentLocation === location.id ? 'secondary' : 'default'}
              >
                {currentLocation === location.id ? 'Current Location' : 'Travel Here'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
