export interface Garden {
  id: string;
  name: string;
  location: string;
  zipCode: string;
  beds: Bed[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Bed {
  id: string;
  name: string;
  dimensions: {
    width: number;
    height: number;
  };
  position: {
    x: number;
    y: number;
  };
  plants: Plant[];
}

export interface Plant {
  id: string;
  typeId: string;
  plantedDate: Date;
  position: {
    x: number;
    y: number;
  };
  lastWatered?: Date;
  harvestedDate?: Date;
  notes?: string;
  quantity: number;
}

export interface PlantType {
  id: string;
  name: string;
  category: 'vegetable' | 'herb' | 'fruit';
  growthStages: GrowthStage[];
  wateringFrequency: number; // days
  harvestWindow: number; // days from planting
  spacing: number; // inches
  companionPlants: string[];
  description: string;
  careInstructions: string[];
  icon: string;
}

export interface GrowthStage {
  name: string;
  daysFromPlanting: number;
  description: string;
  visualProperties: {
    size: number; // relative size multiplier
    color: string;
    icon?: string;
  };
}

export interface WeatherData {
  current: {
    temperature: number;
    humidity: number;
    description: string;
    icon: string;
  };
  forecast: WeatherForecast[];
  rainfall: {
    today: number;
    yesterday: number;
    thisWeek: number;
  };
}

export interface WeatherForecast {
  date: Date;
  high: number;
  low: number;
  description: string;
  icon: string;
  precipitationChance: number;
  precipitation: number;
}

export interface CareTask {
  id: string;
  type: 'water' | 'harvest' | 'plant' | 'fertilize';
  plantId: string;
  description: string;
  dueDate: Date;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}

export interface GardenState {
  currentGarden?: Garden;
  plantTypes: PlantType[];
  weather?: WeatherData;
  careTasks: CareTask[];
}

export type PlantGrowthStatus = 'seed' | 'sprout' | 'seedling' | 'mature' | 'harvest-ready' | 'past-prime';