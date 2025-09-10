import { Plant, PlantType, PlantGrowthStatus } from '../types';
import { differenceInDays } from 'date-fns';

export function getPlantGrowthStatus(plant: Plant, plantType: PlantType): PlantGrowthStatus {
  if (plant.harvestedDate) {
    return 'past-prime';
  }

  const daysFromPlanting = differenceInDays(new Date(), plant.plantedDate);
  
  // Find the current growth stage
  const currentStage = plantType.growthStages
    .slice()
    .reverse()
    .find(stage => daysFromPlanting >= stage.daysFromPlanting);
  
  if (!currentStage) {
    return 'seed';
  }

  // Check if it's past harvest window
  if (daysFromPlanting > plantType.harvestWindow) {
    return 'past-prime';
  }

  // Check if it's ready for harvest (last stage)
  const isLastStage = currentStage === plantType.growthStages[plantType.growthStages.length - 1];
  if (isLastStage && daysFromPlanting >= currentStage.daysFromPlanting) {
    return 'harvest-ready';
  }

  // Map stage names to status
  const stageName = currentStage.name.toLowerCase();
  if (stageName.includes('seed')) return 'seed';
  if (stageName.includes('sprout')) return 'sprout';
  if (stageName.includes('seedling') || stageName.includes('young')) return 'seedling';
  if (stageName.includes('harvest')) return 'harvest-ready';
  
  return 'mature';
}

export function getCurrentGrowthStage(plant: Plant, plantType: PlantType) {
  const daysFromPlanting = differenceInDays(new Date(), plant.plantedDate);
  
  return plantType.growthStages
    .slice()
    .reverse()
    .find(stage => daysFromPlanting >= stage.daysFromPlanting) || plantType.growthStages[0];
}

export function needsWatering(plant: Plant, plantType: PlantType): boolean {
  if (!plant.lastWatered) {
    return true; // Never watered
  }
  
  const daysSinceWatered = differenceInDays(new Date(), plant.lastWatered);
  return daysSinceWatered >= plantType.wateringFrequency;
}

export function isReadyForHarvest(plant: Plant, plantType: PlantType): boolean {
  const status = getPlantGrowthStatus(plant, plantType);
  return status === 'harvest-ready';
}

export function getDaysUntilHarvest(plant: Plant, plantType: PlantType): number {
  const daysFromPlanting = differenceInDays(new Date(), plant.plantedDate);
  const lastStage = plantType.growthStages[plantType.growthStages.length - 1];
  
  return Math.max(0, lastStage.daysFromPlanting - daysFromPlanting);
}

export function getPlantHealthScore(plant: Plant, plantType: PlantType): number {
  const status = getPlantGrowthStatus(plant, plantType);
  const needsWater = needsWatering(plant, plantType);
  
  let score = 100;
  
  // Deduct points for needing water
  if (needsWater) {
    const daysSinceWatered = plant.lastWatered 
      ? differenceInDays(new Date(), plant.lastWatered)
      : differenceInDays(new Date(), plant.plantedDate);
    score -= Math.min(50, daysSinceWatered * 10);
  }
  
  // Deduct points for being past prime
  if (status === 'past-prime') {
    score -= 30;
  }
  
  return Math.max(0, score);
}