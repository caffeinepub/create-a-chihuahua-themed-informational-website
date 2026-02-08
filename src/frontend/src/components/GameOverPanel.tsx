import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface GameOverPanelProps {
  onRestart: () => void;
}

export default function GameOverPanel({ onRestart }: GameOverPanelProps) {
  return (
    <Card className="border-destructive/50 bg-destructive/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-destructive">
          <AlertTriangle className="w-6 h-6" />
          Adventure Over
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">
          Your energy or hydration has run out! Even the bravest Chihuahua needs rest and refreshment.
        </p>
        <Button onClick={onRestart} size="lg" className="w-full">
          <RotateCcw className="w-4 h-4 mr-2" />
          Start New Adventure
        </Button>
      </CardContent>
    </Card>
  );
}
