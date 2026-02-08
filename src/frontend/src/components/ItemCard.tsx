import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Utensils } from 'lucide-react';
import type { Item } from '../game/items';

interface ItemCardProps {
  item: Item;
  showActions?: boolean;
  onUse?: () => void;
}

export default function ItemCard({ item, showActions = false, onUse }: ItemCardProps) {
  return (
    <Card className={item.isDanger ? 'border-destructive/50 bg-destructive/5' : ''}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{item.name}</CardTitle>
            <Badge variant={item.isDanger ? 'destructive' : 'secondary'} className="mt-1">
              {item.category}
            </Badge>
          </div>
          {item.icon && (
            <img src={item.icon} alt="" className="w-12 h-12 rounded" />
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">{item.description}</p>
        
        {item.isDanger && (
          <div className="flex items-center gap-2 text-destructive font-bold">
            <AlertTriangle className="w-5 h-5" />
            <span>LEAVE IT!</span>
          </div>
        )}

        {item.effects && (
          <div className="text-sm space-y-1">
            {item.effects.energy && (
              <p className="text-green-600 dark:text-green-400">
                Energy: {item.effects.energy > 0 ? '+' : ''}{item.effects.energy}
              </p>
            )}
            {item.effects.hydration && (
              <p className="text-blue-600 dark:text-blue-400">
                Hydration: {item.effects.hydration > 0 ? '+' : ''}{item.effects.hydration}
              </p>
            )}
          </div>
        )}

        {showActions && onUse && item.usable && (
          <Button onClick={onUse} size="sm" className="w-full">
            <Utensils className="w-4 h-4 mr-2" />
            Use Item
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
