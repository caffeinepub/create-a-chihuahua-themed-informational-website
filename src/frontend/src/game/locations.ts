export interface Location {
  id: string;
  name: string;
  region: string;
  description: string;
  visualCues: string;
  hiddenCollectible: string;
  sceneAsset: string;
  mapPosition: { x: string; y: string };
  emoji: string;
}

export const locations: Location[] = [
  {
    id: 'central-park',
    name: 'Central Park',
    region: 'New York City, USA',
    description: 'The famous off-leash hours area in the heart of Manhattan.',
    visualCues: 'Skyscrapers tower in the background, green grass stretches before you, and squirrels dart between trees.',
    hiddenCollectible: '"Big Apple" Squeaky Toy',
    sceneAsset: '/assets/generated/scene-central-park.dim_2400x800.png',
    mapPosition: { x: '75%', y: '35%' },
    emoji: '🏙️'
  },
  {
    id: 'banff',
    name: 'Banff National Park',
    region: 'Alberta, Canada',
    description: 'Stunning mountains and turquoise lakes in the Canadian Rockies.',
    visualCues: 'Pine trees line rocky paths, snow-capped peaks tower above, and turquoise lakes shimmer in the distance.',
    hiddenCollectible: 'Red Maple Leaf Bandana',
    sceneAsset: '/assets/generated/scene-banff.dim_2400x800.png',
    mapPosition: { x: '30%', y: '25%' },
    emoji: '🏔️'
  },
  {
    id: 'parque-mexico',
    name: 'Parque México',
    region: 'Mexico City, Mexico',
    description: 'Famous for its dog training zones and beautiful Art Deco pathways.',
    visualCues: 'Lush Art Deco pathways wind through the park, fountains bubble, and many other dogs play nearby.',
    hiddenCollectible: 'Mini Lucha Libre Mask (Toy)',
    sceneAsset: '/assets/generated/scene-parque-mexico.dim_2400x800.png',
    mapPosition: { x: '40%', y: '65%' },
    emoji: '🌳'
  },
  {
    id: 'carmel-beach',
    name: 'Carmel Beach',
    region: 'California, USA',
    description: 'A legendary off-leash beach on the California coast.',
    visualCues: 'White sand stretches endlessly, cypress trees frame the view, and ocean waves crash rhythmically.',
    hiddenCollectible: 'Driftwood Stick (Legendary Rarity)',
    sceneAsset: '/assets/generated/scene-carmel-beach.dim_2400x800.png',
    mapPosition: { x: '15%', y: '45%' },
    emoji: '🏖️'
  },
  {
    id: 'key-west',
    name: 'Key West',
    region: 'Florida, USA',
    description: 'Tropical island vibes with famous free-roaming chickens.',
    visualCues: 'Palm trees sway in the breeze, colorful buildings line the streets, and chickens roam freely.',
    hiddenCollectible: 'Conch Shell Chew Toy',
    sceneAsset: '/assets/generated/scene-key-west.dim_2400x800.png',
    mapPosition: { x: '70%', y: '70%' },
    emoji: '🌴'
  }
];
