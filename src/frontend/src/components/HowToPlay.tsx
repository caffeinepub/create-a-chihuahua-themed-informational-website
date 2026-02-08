import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info, Keyboard, Mouse, Smartphone } from 'lucide-react';

export default function HowToPlay() {
  return (
    <div className="space-y-8">
      <div className="prose prose-lg max-w-none">
        <p className="text-muted-foreground leading-relaxed text-center mb-8">
          Welcome to The Great North American Chi-Venture! Here's everything you need to know to start your adventure.
        </p>
      </div>

      <Tabs defaultValue="basics" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="basics">Basics</TabsTrigger>
          <TabsTrigger value="controls">Controls</TabsTrigger>
          <TabsTrigger value="tutorial">Tutorial</TabsTrigger>
        </TabsList>

        <TabsContent value="basics" className="space-y-6 mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🗺️</span>
                  Travel & Explore
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-muted-foreground">
                <p>Select a location from the map to travel. Each journey costs energy, so plan wisely!</p>
                <p>Once at a location, pan the scene to look around and discover what's hidden.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🐾</span>
                  Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-muted-foreground">
                <p><strong>Sniff:</strong> Search for items and clues in your surroundings.</p>
                <p><strong>Dig:</strong> Uncover buried treasures and hidden collectibles.</p>
                <p><strong>Beg:</strong> Interact with NPCs who might share treats or items.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  Survival
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-muted-foreground">
                <p><strong>Energy:</strong> Depletes with travel and actions. Restore with safe foods.</p>
                <p><strong>Hydration:</strong> Find water bowls and fountains to stay hydrated.</p>
                <p>If either meter reaches zero, your adventure ends!</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🎒</span>
                  Inventory
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-muted-foreground">
                <p>Collect items in your "Doggy Bag" inventory.</p>
                <p>Use safe foods to restore energy and hydration.</p>
                <p>Avoid toxic items marked with "Leave It!" warnings.</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="controls" className="space-y-6 mt-6">
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mouse className="w-5 h-5" />
                  Desktop
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p><strong>Pan Scene:</strong> Click and drag on the scene viewer</p>
                <p><strong>Actions:</strong> Click Sniff, Dig, or Beg buttons</p>
                <p><strong>Navigate:</strong> Click location markers on the map</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Keyboard className="w-5 h-5" />
                  Keyboard
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p><strong>Pan Scene:</strong> Left/Right arrow keys</p>
                <p><strong>Actions:</strong> Tab to buttons, Enter to activate</p>
                <p><strong>Navigate:</strong> Tab through interactive elements</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5" />
                  Mobile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p><strong>Pan Scene:</strong> Swipe left/right on scene</p>
                <p><strong>Actions:</strong> Tap Sniff, Dig, or Beg buttons</p>
                <p><strong>Navigate:</strong> Tap location markers on map</p>
              </CardContent>
            </Card>
          </div>

          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Accessibility</AlertTitle>
            <AlertDescription>
              All game controls are keyboard accessible. Use Tab to navigate between interactive elements 
              and Enter/Space to activate buttons. The scene viewer can be controlled with arrow keys.
            </AlertDescription>
          </Alert>
        </TabsContent>

        <TabsContent value="tutorial" className="space-y-6 mt-6">
          <Card className="border-primary/50">
            <CardHeader>
              <CardTitle className="text-2xl">Example Turn: Arriving at Banff</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4 text-muted-foreground">
                <div className="bg-accent/30 p-4 rounded-lg">
                  <p className="font-semibold text-foreground mb-2">📍 Arrival</p>
                  <p className="italic">
                    "You arrive at Banff National Park, Alberta, Canada. The crisp mountain air fills your tiny lungs. 
                    Snow-capped peaks tower above turquoise lakes, and pine trees line the rocky paths. Your paws 
                    tingle with excitement!"
                  </p>
                </div>

                <div className="bg-accent/30 p-4 rounded-lg">
                  <p className="font-semibold text-foreground mb-2">👀 Look Around</p>
                  <p className="italic">
                    "You pan the scene left and right, taking in the breathtaking views. A hiking trail winds through 
                    the forest, and you spot a picnic area near the lake shore. Something red catches your eye near 
                    a pine tree..."
                  </p>
                </div>

                <div className="bg-accent/30 p-4 rounded-lg">
                  <p className="font-semibold text-foreground mb-2">🐾 Action: Sniff</p>
                  <p className="italic">
                    "You sniff around the base of the pine tree. Success! You discover a piece of Plain Cooked Salmon 
                    left by a hiker. This high-value treat will restore significant energy!"
                  </p>
                  <p className="mt-2 text-sm text-green-600 dark:text-green-400">
                    ✓ Safe item found: Plain Cooked Salmon (+15 Energy)
                  </p>
                </div>

                <div className="bg-accent/30 p-4 rounded-lg border-2 border-destructive/50">
                  <p className="font-semibold text-foreground mb-2">⚠️ Danger Avoided</p>
                  <p className="italic">
                    "Near the picnic area, you spot a chocolate bar wrapper with some chocolate still inside. 
                    Your instincts kick in..."
                  </p>
                  <p className="mt-2 text-lg font-bold text-destructive">
                    🚫 LEAVE IT!
                  </p>
                  <p className="mt-2 text-sm">
                    Chocolate is toxic to dogs! You wisely avoid it, but the temptation costs you 5 energy.
                  </p>
                </div>

                <div className="bg-primary/10 p-4 rounded-lg">
                  <p className="font-semibold text-foreground mb-2">🏆 Hidden Collectible</p>
                  <p className="italic">
                    "As you continue exploring, you dig near a rock formation and uncover the legendary 
                    Red Maple Leaf Bandana! This unique souvenir is added to your collection."
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
