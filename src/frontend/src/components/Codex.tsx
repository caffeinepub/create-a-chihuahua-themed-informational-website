import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { items } from '../game/items';
import { locations } from '../game/locations';
import { encounters } from '../game/encounters';
import ItemCard from './ItemCard';

export default function Codex() {
  const safeItems = items.filter(item => !item.isDanger);
  const dangerItems = items.filter(item => item.isDanger);

  return (
    <Tabs defaultValue="locations" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="locations">Locations</TabsTrigger>
        <TabsTrigger value="items">Items</TabsTrigger>
        <TabsTrigger value="npcs">NPCs</TabsTrigger>
      </TabsList>

      <TabsContent value="locations" className="space-y-6 mt-6">
        <div className="prose prose-lg max-w-none mb-8">
          <p className="text-muted-foreground">
            Explore five amazing pet-friendly locations across North America. Each location has unique 
            visuals, hidden collectibles, and special encounters waiting to be discovered.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {locations.map((location) => (
            <Card key={location.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">{location.emoji}</span>
                  {location.name}
                </CardTitle>
                <p className="text-sm text-muted-foreground">{location.region}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">{location.description}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-sm mb-2">Visual Cues</h4>
                  <p className="text-sm text-muted-foreground">{location.visualCues}</p>
                </div>

                <div className="pt-2 border-t border-border">
                  <h4 className="font-semibold text-sm mb-2 text-primary">Hidden Collectible</h4>
                  <p className="text-sm font-medium">{location.hiddenCollectible}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="items" className="space-y-6 mt-6">
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-green-600 dark:text-green-400">
              Safe Foods (Restore Energy/Hydration)
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {safeItems.map((item) => (
                <ItemCard key={item.id} item={item} showActions={false} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-4 text-destructive">
              Danger Items (Toxic - Avoid!)
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dangerItems.map((item) => (
                <ItemCard key={item.id} item={item} showActions={false} />
              ))}
            </div>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="npcs" className="space-y-6 mt-6">
        <div className="prose prose-lg max-w-none mb-8">
          <p className="text-muted-foreground">
            Meet friendly (and not-so-friendly) characters during your adventure. Each NPC has unique 
            interactions and effects on your journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {encounters.map((encounter) => (
            <Card key={encounter.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-3xl">{encounter.emoji}</span>
                  {encounter.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">{encounter.description}</p>
                
                <div className="pt-2 border-t border-border">
                  <h4 className="font-semibold text-sm mb-2">Effect</h4>
                  <p className="text-sm">{encounter.effectDescription}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
}
