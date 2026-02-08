import { Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface GameHeroProps {
  onStart: () => void;
}

export default function GameHero({ onStart }: GameHeroProps) {
  const scrollToPlay = () => {
    document.getElementById('play')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleStart = () => {
    onStart();
    scrollToPlay();
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/10 via-background to-accent/20">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'url(/assets/generated/pawprint-pattern.dim_1024x1024.png)',
            backgroundSize: '200px 200px',
            backgroundRepeat: 'repeat'
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center py-20">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
            The Great North American Chi-Venture
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Embark on an epic journey as a brave Chihuahua exploring pet-friendly locations across 
            North America. Scavenge for supplies, collect souvenirs, and manage your energy as you 
            travel from Central Park to Banff, discovering hidden treasures along the way!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={handleStart}
              size="lg"
              className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Adventure
            </Button>
            <Button
              onClick={scrollToPlay}
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 rounded-full"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Continue Game
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-4 text-sm text-muted-foreground">
            <div className="flex flex-col items-center gap-2">
              <div className="text-3xl">🗺️</div>
              <span>5 Locations</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="text-3xl">🎒</div>
              <span>Collect Items</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="text-3xl">⚡</div>
              <span>Manage Energy</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="text-3xl">🐾</div>
              <span>Meet NPCs</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="text-3xl">🏆</div>
              <span>Find Treasures</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
