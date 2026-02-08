import GameHero from './components/GameHero';
import TopNav from './components/TopNav';
import Section from './components/Section';
import HowToPlay from './components/HowToPlay';
import MapSelector from './components/MapSelector';
import SceneViewer from './components/SceneViewer';
import GameHUD from './components/GameHUD';
import ActionPanel from './components/ActionPanel';
import TurnLog from './components/TurnLog';
import InventoryPanel from './components/InventoryPanel';
import GameOverPanel from './components/GameOverPanel';
import Codex from './components/Codex';
import { useGameState } from './game/useGameState';
import { Heart } from 'lucide-react';

function App() {
  const gameState = useGameState();

  return (
    <div className="min-h-screen">
      <TopNav />
      <GameHero onStart={() => gameState.actions.startGame()} />
      
      <main>
        {/* Play Section */}
        <Section id="play" title="Play">
          <div className="space-y-8">
            {/* Game HUD - Always visible during gameplay */}
            <GameHUD 
              energy={gameState.state.energy}
              hydration={gameState.state.hydration}
              location={gameState.state.currentLocation}
              isGameOver={gameState.state.isGameOver}
            />

            {/* Scene Viewer */}
            <SceneViewer location={gameState.state.currentLocation} />

            {/* Game Over Panel */}
            {gameState.state.isGameOver && (
              <GameOverPanel onRestart={() => gameState.actions.restart()} />
            )}

            {/* Action Panel */}
            {!gameState.state.isGameOver && (
              <ActionPanel 
                onSniff={() => gameState.actions.performAction('sniff')}
                onDig={() => gameState.actions.performAction('dig')}
                onBeg={() => gameState.actions.performAction('beg')}
                disabled={gameState.state.isGameOver}
              />
            )}

            {/* Turn Log */}
            <TurnLog messages={gameState.state.turnLog} />
          </div>
        </Section>

        {/* How to Play Section */}
        <Section id="how-to-play" title="How to Play" className="bg-accent/30">
          <HowToPlay />
        </Section>

        {/* Locations (Map) Section */}
        <Section id="locations" title="Locations">
          <MapSelector 
            currentLocation={gameState.state.currentLocation}
            onSelectLocation={(locationId) => gameState.actions.travelTo(locationId)}
            disabled={gameState.state.isGameOver}
          />
        </Section>

        {/* Inventory Section */}
        <Section id="inventory" title="Doggy Bag" className="bg-accent/30">
          <InventoryPanel 
            inventory={gameState.state.inventory}
            pendingFind={gameState.state.pendingFind}
            onCollect={() => gameState.actions.collectItem()}
            onUseItem={(itemId) => gameState.actions.useItem(itemId)}
            onRestart={() => gameState.actions.restart()}
          />
        </Section>

        {/* Codex Section */}
        <Section id="codex" title="Codex">
          <Codex />
        </Section>
      </main>

      <footer className="bg-primary text-primary-foreground py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="flex items-center justify-center gap-2 text-sm">
            © 2026. Built with <Heart className="w-4 h-4 fill-current" /> using{' '}
            <a 
              href="https://caffeine.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline hover:no-underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
