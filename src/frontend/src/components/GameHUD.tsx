import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Battery, Droplets, MapPin } from 'lucide-react';
import { locations } from '../game/locations';

interface GameHUDProps {
  energy: number;
  hydration: number;
  location: string;
  isGameOver: boolean;
}

export default function GameHUD({ energy, hydration, location, isGameOver }: GameHUDProps) {
  const currentLocation = locations.find(loc => loc.id === location);
  const energyPercent = (energy / 100) * 100;
  const hydrationPercent = (hydration / 100) * 100;

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <Card className={isGameOver ? 'opacity-50' : ''}>
        <CardContent className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <Battery className={`w-5 h-5 ${energy <= 20 ? 'text-destructive' : 'text-primary'}`} />
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-semibold">Energy</span>
                <span className="text-sm font-bold">{energy}/100</span>
              </div>
              <Progress 
                value={energyPercent} 
                className={`h-2 ${energy <= 20 ? '[&>div]:bg-destructive' : ''}`}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className={isGameOver ? 'opacity-50' : ''}>
        <CardContent className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <Droplets className={`w-5 h-5 ${hydration <= 20 ? 'text-destructive' : 'text-blue-500'}`} />
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-semibold">Hydration</span>
                <span className="text-sm font-bold">{hydration}/100</span>
              </div>
              <Progress 
                value={hydrationPercent} 
                className={`h-2 ${hydration <= 20 ? '[&>div]:bg-destructive' : '[&>div]:bg-blue-500'}`}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-primary" />
            <div className="flex-1">
              <span className="text-sm font-semibold block">Current Location</span>
              <span className="text-sm text-muted-foreground">{currentLocation?.name || 'Unknown'}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
