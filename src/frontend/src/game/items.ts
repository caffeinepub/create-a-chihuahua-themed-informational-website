export interface Item {
  id: string;
  name: string;
  category: 'Safe Food' | 'Danger' | 'Collectible' | 'Water';
  description: string;
  isDanger: boolean;
  usable: boolean;
  effects?: {
    energy?: number;
    hydration?: number;
  };
  icon?: string;
}

export const items: Item[] = [
  // Safe Foods
  {
    id: 'pumpkin',
    name: 'Plain Pumpkin',
    category: 'Safe Food',
    description: 'A healthy treat found near cafes. Rich in fiber and vitamins.',
    isDanger: false,
    usable: true,
    effects: { energy: 10, hydration: 5 },
    icon: '/assets/generated/item-pumpkin.dim_256x256.png'
  },
  {
    id: 'green-beans',
    name: 'Green Beans',
    category: 'Safe Food',
    description: 'Crunchy and nutritious. A perfect low-calorie snack.',
    isDanger: false,
    usable: true,
    effects: { energy: 8, hydration: 3 },
    icon: '/assets/generated/item-green-beans.dim_256x256.png'
  },
  {
    id: 'salmon',
    name: 'Plain Cooked Salmon',
    category: 'Safe Food',
    description: 'High-value protein found in the Pacific Northwest. Delicious and energizing!',
    isDanger: false,
    usable: true,
    effects: { energy: 15, hydration: 5 },
    icon: '/assets/generated/item-salmon.dim_256x256.png'
  },
  {
    id: 'sweet-potato',
    name: 'Sweet Potato',
    category: 'Safe Food',
    description: 'A chewy treat packed with nutrients and natural sweetness.',
    isDanger: false,
    usable: true,
    effects: { energy: 12, hydration: 4 },
    icon: '/assets/generated/item-sweet-potato.dim_256x256.png'
  },
  {
    id: 'ice-cubes',
    name: 'Ice Cubes',
    category: 'Water',
    description: 'Refreshing frozen water found in warm climates. Perfect for hydration!',
    isDanger: false,
    usable: true,
    effects: { energy: 2, hydration: 15 },
    icon: '/assets/generated/item-ice-cubes.dim_256x256.png'
  },
  {
    id: 'popcorn',
    name: 'Plain Popcorn',
    category: 'Safe Food',
    description: 'A light snack sometimes dropped by tourists. Plain and unsalted.',
    isDanger: false,
    usable: true,
    effects: { energy: 5, hydration: 2 },
    icon: '/assets/generated/item-pumpkin.dim_256x256.png'
  },
  // Danger Items
  {
    id: 'xylitol',
    name: 'Xylitol (Gum/Candy)',
    category: 'Danger',
    description: 'CRITICAL DANGER! Artificial sweetener extremely toxic to dogs. Can cause liver failure.',
    isDanger: true,
    usable: false,
    effects: { energy: -20 },
    icon: '/assets/generated/item-xylitol.dim_256x256.png'
  },
  {
    id: 'chocolate',
    name: 'Chocolate Bar',
    category: 'Danger',
    description: 'Toxic to dogs! Contains theobromine which dogs cannot metabolize.',
    isDanger: true,
    usable: false,
    effects: { energy: -15 },
    icon: '/assets/generated/item-chocolate.dim_256x256.png'
  },
  {
    id: 'cooked-bone',
    name: 'Cooked Bone',
    category: 'Danger',
    description: 'Splinter risk! Cooked bones can break into sharp pieces and cause internal damage.',
    isDanger: true,
    usable: false,
    effects: { energy: -10 },
    icon: '/assets/generated/item-cooked-bone.dim_256x256.png'
  },
  {
    id: 'coffee',
    name: 'Coffee/Caffeine',
    category: 'Danger',
    description: 'Toxic stimulant! Caffeine can cause rapid heart rate and seizures in dogs.',
    isDanger: true,
    usable: false,
    effects: { energy: -12 },
    icon: '/assets/generated/item-coffee.dim_256x256.png'
  },
  {
    id: 'macadamia',
    name: 'Macadamia Nuts',
    category: 'Danger',
    description: 'Toxic to dogs! Can cause weakness, vomiting, and tremors.',
    isDanger: true,
    usable: false,
    effects: { energy: -10 },
    icon: '/assets/generated/item-coffee.dim_256x256.png'
  }
];
