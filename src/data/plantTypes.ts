import { PlantType } from '../types';

export const plantTypes: PlantType[] = [
  {
    id: 'tomato',
    name: 'Tomato',
    category: 'vegetable',
    growthStages: [
      {
        name: 'Seed',
        daysFromPlanting: 0,
        description: 'Recently planted seed',
        visualProperties: { size: 0.3, color: '#8B4513', icon: '🌱' }
      },
      {
        name: 'Sprout',
        daysFromPlanting: 7,
        description: 'First leaves emerging',
        visualProperties: { size: 0.5, color: '#90EE90', icon: '🌱' }
      },
      {
        name: 'Seedling',
        daysFromPlanting: 21,
        description: 'Young plant with true leaves',
        visualProperties: { size: 0.7, color: '#32CD32', icon: '🌿' }
      },
      {
        name: 'Mature',
        daysFromPlanting: 45,
        description: 'Full-grown plant with flowers',
        visualProperties: { size: 1.0, color: '#228B22', icon: '🍀' }
      },
      {
        name: 'Harvest Ready',
        daysFromPlanting: 75,
        description: 'Ripe tomatoes ready to pick',
        visualProperties: { size: 1.2, color: '#FF6347', icon: '🍅' }
      }
    ],
    wateringFrequency: 2,
    harvestWindow: 90,
    spacing: 18,
    companionPlants: ['basil', 'parsley'],
    description: 'Classic garden tomato, perfect for salads and cooking',
    careInstructions: [
      'Water deeply 2-3 times per week',
      'Provide support with stakes or cages',
      'Pinch suckers for better fruit production'
    ],
    icon: '🍅'
  },
  {
    id: 'lettuce',
    name: 'Lettuce',
    category: 'vegetable',
    growthStages: [
      {
        name: 'Seed',
        daysFromPlanting: 0,
        description: 'Recently planted seed',
        visualProperties: { size: 0.3, color: '#8B4513', icon: '🌱' }
      },
      {
        name: 'Sprout',
        daysFromPlanting: 5,
        description: 'First leaves emerging',
        visualProperties: { size: 0.4, color: '#90EE90', icon: '🌱' }
      },
      {
        name: 'Young Leaves',
        daysFromPlanting: 14,
        description: 'Small lettuce leaves forming',
        visualProperties: { size: 0.6, color: '#32CD32', icon: '🥬' }
      },
      {
        name: 'Harvest Ready',
        daysFromPlanting: 30,
        description: 'Full head ready for harvest',
        visualProperties: { size: 1.0, color: '#228B22', icon: '🥬' }
      }
    ],
    wateringFrequency: 1,
    harvestWindow: 45,
    spacing: 6,
    companionPlants: ['carrots', 'radishes'],
    description: 'Quick-growing leafy green, perfect for fresh salads',
    careInstructions: [
      'Keep soil consistently moist',
      'Harvest outer leaves first',
      'Plant in partial shade in hot weather'
    ],
    icon: '🥬'
  },
  {
    id: 'basil',
    name: 'Basil',
    category: 'herb',
    growthStages: [
      {
        name: 'Seed',
        daysFromPlanting: 0,
        description: 'Recently planted seed',
        visualProperties: { size: 0.3, color: '#8B4513', icon: '🌱' }
      },
      {
        name: 'Sprout',
        daysFromPlanting: 7,
        description: 'First leaves emerging',
        visualProperties: { size: 0.4, color: '#90EE90', icon: '🌱' }
      },
      {
        name: 'Young Plant',
        daysFromPlanting: 21,
        description: 'Fragrant leaves developing',
        visualProperties: { size: 0.7, color: '#32CD32', icon: '🌿' }
      },
      {
        name: 'Harvest Ready',
        daysFromPlanting: 40,
        description: 'Full, aromatic leaves ready to pick',
        visualProperties: { size: 1.0, color: '#228B22', icon: '🌿' }
      }
    ],
    wateringFrequency: 2,
    harvestWindow: 90,
    spacing: 8,
    companionPlants: ['tomato', 'peppers'],
    description: 'Aromatic herb perfect for cooking and pest control',
    careInstructions: [
      'Pinch flowers to encourage leaf growth',
      'Harvest regularly for best flavor',
      'Protect from cold temperatures'
    ],
    icon: '🌿'
  },
  {
    id: 'carrots',
    name: 'Carrots',
    category: 'vegetable',
    growthStages: [
      {
        name: 'Seed',
        daysFromPlanting: 0,
        description: 'Recently planted seed',
        visualProperties: { size: 0.3, color: '#8B4513', icon: '🌱' }
      },
      {
        name: 'Sprout',
        daysFromPlanting: 14,
        description: 'Feathery green tops emerging',
        visualProperties: { size: 0.4, color: '#90EE90', icon: '🌱' }
      },
      {
        name: 'Growing',
        daysFromPlanting: 30,
        description: 'Developing underground root',
        visualProperties: { size: 0.7, color: '#32CD32', icon: '🥕' }
      },
      {
        name: 'Harvest Ready',
        daysFromPlanting: 70,
        description: 'Full-sized orange carrots',
        visualProperties: { size: 1.0, color: '#FF8C00', icon: '🥕' }
      }
    ],
    wateringFrequency: 3,
    harvestWindow: 90,
    spacing: 2,
    companionPlants: ['lettuce', 'chives'],
    description: 'Sweet, crunchy root vegetable',
    careInstructions: [
      'Keep soil loose and well-draining',
      'Thin seedlings to prevent crowding',
      'Water consistently to prevent cracking'
    ],
    icon: '🥕'
  },
  {
    id: 'peppers',
    name: 'Bell Peppers',
    category: 'vegetable',
    growthStages: [
      {
        name: 'Seed',
        daysFromPlanting: 0,
        description: 'Recently planted seed',
        visualProperties: { size: 0.3, color: '#8B4513', icon: '🌱' }
      },
      {
        name: 'Sprout',
        daysFromPlanting: 10,
        description: 'First leaves emerging',
        visualProperties: { size: 0.4, color: '#90EE90', icon: '🌱' }
      },
      {
        name: 'Seedling',
        daysFromPlanting: 28,
        description: 'Strong stems and leaves',
        visualProperties: { size: 0.7, color: '#32CD32', icon: '🌿' }
      },
      {
        name: 'Flowering',
        daysFromPlanting: 50,
        description: 'White flowers appearing',
        visualProperties: { size: 0.9, color: '#228B22', icon: '🌸' }
      },
      {
        name: 'Harvest Ready',
        daysFromPlanting: 80,
        description: 'Full-sized colorful peppers',
        visualProperties: { size: 1.2, color: '#FF6B35', icon: '🫑' }
      }
    ],
    wateringFrequency: 2,
    harvestWindow: 120,
    spacing: 12,
    companionPlants: ['basil', 'tomato'],
    description: 'Colorful, sweet peppers perfect for cooking',
    careInstructions: [
      'Provide warm, sunny location',
      'Support heavy plants with stakes',
      'Pick peppers regularly to encourage production'
    ],
    icon: '🫑'
  },
  {
    id: 'radishes',
    name: 'Radishes',
    category: 'vegetable',
    growthStages: [
      {
        name: 'Seed',
        daysFromPlanting: 0,
        description: 'Recently planted seed',
        visualProperties: { size: 0.3, color: '#8B4513', icon: '🌱' }
      },
      {
        name: 'Sprout',
        daysFromPlanting: 4,
        description: 'Quick germination',
        visualProperties: { size: 0.4, color: '#90EE90', icon: '🌱' }
      },
      {
        name: 'Growing',
        daysFromPlanting: 15,
        description: 'Root developing underground',
        visualProperties: { size: 0.7, color: '#32CD32', icon: '🌿' }
      },
      {
        name: 'Harvest Ready',
        daysFromPlanting: 25,
        description: 'Crisp, spicy radishes ready',
        visualProperties: { size: 1.0, color: '#DC143C', icon: '🥔' }
      }
    ],
    wateringFrequency: 1,
    harvestWindow: 35,
    spacing: 1,
    companionPlants: ['lettuce', 'carrots'],
    description: 'Fast-growing, peppery root vegetable',
    careInstructions: [
      'Harvest promptly when ready',
      'Keep soil consistently moist',
      'Great for succession planting'
    ],
    icon: '🔴'
  }
];