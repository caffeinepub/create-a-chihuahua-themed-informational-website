import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RotateCcw, Package } from 'lucide-react';
import ItemCard from './ItemCard';
import { items } from '../game/items';
import type { InventoryItem, PendingFind } from '../game/useGameState';

interface InventoryPanelProps {
  inventory: InventoryItem[];
  pendingFind: PendingFind | null;
  onCollect: () => void;
  onUseItem: (itemId: string) => void;
  onRestart: () => void;
}

export default function InventoryPanel({ 
  inventory, 
  pendingFind, 
  onCollect, 
  onUseItem,
  onRestart 
}: InventoryPanelProps) {
  return (
    <div className="space-y-6">
      {/* Pending Find */}
      {pendingFind && (
        <Card className="border-primary/50 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-2xl">✨</span>
              Item Found!
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ItemCard item={items.find(i => i.id === pendingFind.itemId)!} showActions={false} />
            <Button onClick={onCollect} className="w-full" size="lg">
              <Package className="w-4 h-4 mr-2" />
              Add to Doggy Bag
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Inventory */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Doggy Bag Inventory</CardTitle>
          <Button onClick={onRestart} variant="outline" size="sm">
            <RotateCcw className="w-4 h-4 mr-2" />
            New Game
          </Button>
        </CardHeader>
        <CardContent>
          {inventory.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Your Doggy Bag is empty.</p>
              <p className="text-sm mt-2">Explore and collect items!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {inventory.map((invItem) => {
                const item = items.find(i => i.id === invItem.itemId);
                if (!item) return null;
                
                return (
                  <div key={invItem.itemId} className="relative">
                    {invItem.quantity > 1 && (
                      <Badge className="absolute -top-2 -right-2 z-10">
                        x{invItem.quantity}
                      </Badge>
                    )}
                    <ItemCard 
                      item={item} 
                      showActions={true}
                      onUse={item.usable ? () => onUseItem(item.id) : undefined}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
