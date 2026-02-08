import { useState, useCallback } from 'react';
import { locations } from './locations';
import { items } from './items';
import { encounters } from './encounters';

export interface InventoryItem {
  itemId: string;
  quantity: number;
}

export interface PendingFind {
  itemId: string;
  message: string;
}

interface GameState {
  energy: number;
  hydration: number;
  currentLocation: string;
  inventory: InventoryItem[];
  turnLog: string[];
  isGameOver: boolean;
  pendingFind: PendingFind | null;
}

const INITIAL_STATE: GameState = {
  energy: 100,
  hydration: 100,
  currentLocation: 'central-park',
  inventory: [],
  turnLog: [],
  isGameOver: false,
  pendingFind: null,
};

export function useGameState() {
  const [state, setState] = useState<GameState>(INITIAL_STATE);

  const addToLog = useCallback((message: string) => {
    setState(prev => ({
      ...prev,
      turnLog: [...prev.turnLog, message]
    }));
  }, []);

  const updateMeters = useCallback((energyChange: number, hydrationChange: number) => {
    setState(prev => {
      const newEnergy = Math.max(0, Math.min(100, prev.energy + energyChange));
      const newHydration = Math.max(0, Math.min(100, prev.hydration + hydrationChange));
      const isGameOver = newEnergy === 0 || newHydration === 0;

      return {
        ...prev,
        energy: newEnergy,
        hydration: newHydration,
        isGameOver
      };
    });
  }, []);

  const travelTo = useCallback((locationId: string) => {
    if (state.isGameOver) return;
    
    const location = locations.find(loc => loc.id === locationId);
    if (!location || locationId === state.currentLocation) return;

    setState(prev => ({
      ...prev,
      currentLocation: locationId
    }));

    addToLog(`🗺️ You travel to ${location.name}. ${location.visualCues}`);
    updateMeters(-10, -10);
  }, [state.isGameOver, state.currentLocation, addToLog, updateMeters]);

  const performAction = useCallback((action: 'sniff' | 'dig' | 'beg') => {
    if (state.isGameOver || state.pendingFind) return;

    // Cost energy for action
    updateMeters(-5, -3);

    const random = Math.random();
    
    // 30% chance of encounter
    if (random < 0.3) {
      const encounter = encounters[Math.floor(Math.random() * encounters.length)];
      addToLog(`${encounter.emoji} ${encounter.message}`);
      
      if (encounter.id === 'tourist') {
        // Tourist drops popcorn
        const popcorn = items.find(i => i.id === 'popcorn');
        if (popcorn) {
          setState(prev => ({
            ...prev,
            pendingFind: {
              itemId: 'popcorn',
              message: 'The tourist dropped some plain popcorn!'
            }
          }));
        }
      } else if (encounter.id === 'squirrel') {
        // Squirrel chase drains energy
        addToLog('You chase the squirrel but miss! The effort drains your energy.');
        updateMeters(-15, 0);
      } else if (encounter.id === 'vet') {
        // Vet restores full health
        setState(prev => ({
          ...prev,
          energy: 100,
          hydration: 100
        }));
        addToLog('The vet restores your energy and hydration to full!');
      }
      return;
    }

    // 40% chance of finding item
    if (random < 0.7) {
      const allItems = [...items];
      const foundItem = allItems[Math.floor(Math.random() * allItems.length)];
      
      if (foundItem.isDanger) {
        addToLog(`⚠️ You found ${foundItem.name}! LEAVE IT! ${foundItem.description}`);
        updateMeters(-10, 0);
      } else {
        const actionVerbs = {
          sniff: 'sniffed out',
          dig: 'dug up',
          beg: 'received'
        };
        addToLog(`✨ You ${actionVerbs[action]} ${foundItem.name}!`);
        setState(prev => ({
          ...prev,
          pendingFind: {
            itemId: foundItem.id,
            message: `Found ${foundItem.name}!`
          }
        }));
      }
      return;
    }

    // Nothing found
    const nothingMessages = {
      sniff: 'You sniff around but don\'t find anything interesting.',
      dig: 'You dig enthusiastically but only find dirt.',
      beg: 'You give your best puppy eyes, but nobody is around.'
    };
    addToLog(nothingMessages[action]);
  }, [state.isGameOver, state.pendingFind, addToLog, updateMeters]);

  const collectItem = useCallback(() => {
    if (!state.pendingFind) return;

    const pendingItemId = state.pendingFind.itemId;
    const item = items.find(i => i.id === pendingItemId);
    if (!item || item.isDanger) return;

    setState(prev => {
      const existingItem = prev.inventory.find(i => i.itemId === item.id);
      const newInventory = existingItem
        ? prev.inventory.map(i => 
            i.itemId === item.id 
              ? { ...i, quantity: i.quantity + 1 }
              : i
          )
        : [...prev.inventory, { itemId: item.id, quantity: 1 }];

      return {
        ...prev,
        inventory: newInventory,
        pendingFind: null
      };
    });

    addToLog(`📦 Added ${item.name} to your Doggy Bag.`);
  }, [state.pendingFind, addToLog]);

  const useItem = useCallback((itemId: string) => {
    const item = items.find(i => i.id === itemId);
    if (!item || !item.usable || item.isDanger) return;

    const invItem = state.inventory.find(i => i.itemId === itemId);
    if (!invItem) return;

    // Apply effects
    if (item.effects) {
      updateMeters(item.effects.energy || 0, item.effects.hydration || 0);
      addToLog(`🍽️ You consumed ${item.name}. ${item.effects.energy ? `Energy ${item.effects.energy > 0 ? '+' : ''}${item.effects.energy}` : ''} ${item.effects.hydration ? `Hydration ${item.effects.hydration > 0 ? '+' : ''}${item.effects.hydration}` : ''}`);
    }

    // Remove from inventory
    setState(prev => ({
      ...prev,
      inventory: invItem.quantity > 1
        ? prev.inventory.map(i => 
            i.itemId === itemId 
              ? { ...i, quantity: i.quantity - 1 }
              : i
          )
        : prev.inventory.filter(i => i.itemId !== itemId)
    }));
  }, [state.inventory, addToLog, updateMeters]);

  const restart = useCallback(() => {
    setState(INITIAL_STATE);
  }, []);

  const startGame = useCallback(() => {
    if (state.turnLog.length === 0) {
      addToLog('🐕 Welcome to The Great North American Chi-Venture! You begin your journey at Central Park, NYC. Your adventure starts now!');
    }
  }, [state.turnLog.length, addToLog]);

  return {
    state,
    actions: {
      travelTo,
      performAction,
      collectItem,
      useItem,
      restart,
      startGame
    }
  };
}
