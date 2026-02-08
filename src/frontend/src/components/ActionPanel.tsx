import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Shovel, Heart } from 'lucide-react';

interface ActionPanelProps {
  onSniff: () => void;
  onDig: () => void;
  onBeg: () => void;
  disabled?: boolean;
}

export default function ActionPanel({ onSniff, onDig, onBeg, disabled }: ActionPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">What will you do?</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-3 gap-4">
          <Button
            onClick={onSniff}
            disabled={disabled}
            size="lg"
            className="h-24 flex-col gap-2"
            variant="outline"
          >
            <Search className="w-8 h-8" />
            <span className="text-lg font-semibold">Sniff</span>
            <span className="text-xs text-muted-foreground">Search for items</span>
          </Button>

          <Button
            onClick={onDig}
            disabled={disabled}
            size="lg"
            className="h-24 flex-col gap-2"
            variant="outline"
          >
            <Shovel className="w-8 h-8" />
            <span className="text-lg font-semibold">Dig</span>
            <span className="text-xs text-muted-foreground">Uncover treasures</span>
          </Button>

          <Button
            onClick={onBeg}
            disabled={disabled}
            size="lg"
            className="h-24 flex-col gap-2"
            variant="outline"
          >
            <Heart className="w-8 h-8" />
            <span className="text-lg font-semibold">Beg</span>
            <span className="text-xs text-muted-foreground">Interact with NPCs</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
