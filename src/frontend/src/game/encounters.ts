export interface Encounter {
  id: string;
  name: string;
  description: string;
  message: string;
  effectDescription: string;
  emoji: string;
}

export const encounters: Encounter[] = [
  {
    id: 'tourist',
    name: 'The Tourist',
    description: 'A friendly visitor exploring the sights.',
    message: 'You encounter a tourist! They smile at your adorable face and drop a treat.',
    effectDescription: 'May drop plain popcorn (safe snack)',
    emoji: '📸'
  },
  {
    id: 'squirrel',
    name: 'The Mean Squirrel',
    description: 'A mischievous squirrel that loves to tease dogs.',
    message: 'A squirrel chatters mockingly from a nearby tree! Do you chase it?',
    effectDescription: 'Chase attempt drains energy if you miss',
    emoji: '🐿️'
  },
  {
    id: 'vet',
    name: 'The Vet',
    description: 'A rare and helpful veterinarian making rounds.',
    message: 'You meet a kind veterinarian! They give you a quick check-up and some treats.',
    effectDescription: 'Restores energy and hydration to full',
    emoji: '⚕️'
  }
];
