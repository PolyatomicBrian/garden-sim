import React from 'react';
import { Plant } from '../types';
import { useGardenStore } from '../store/gardenStore';
import { getCurrentGrowthStage, getPlantGrowthStatus, needsWatering, isReadyForHarvest } from '../utils/plantUtils';

interface PlantRendererProps {
  plant: Plant;
  bedDimensions: { width: number; height: number };
}

export default function PlantRenderer({ plant, bedDimensions }: PlantRendererProps) {
  const { plantTypes } = useGardenStore();
  
  const plantType = plantTypes.find(pt => pt.id === plant.typeId);
  if (!plantType) return null;

  const currentStage = getCurrentGrowthStage(plant, plantType);
  const status = getPlantGrowthStatus(plant, plantType);
  const needsWater = needsWatering(plant, plantType);
  const readyToHarvest = isReadyForHarvest(plant, plantType);

  // Calculate position within the bed (percentage to pixels)
  const positionX = (plant.position.x / 100) * (bedDimensions.width * 20);
  const positionY = (plant.position.y / 100) * (bedDimensions.height * 20);

  // Calculate size based on growth stage and bed size
  const baseSize = Math.min(bedDimensions.width, bedDimensions.height) * 2;
  const size = baseSize * currentStage.visualProperties.size;

  const getStatusClass = () => {
    if (readyToHarvest) return 'animate-sparkle';
    if (needsWater) return 'opacity-70';
    if (status === 'past-prime') return 'opacity-50 grayscale';
    return '';
  };

  const getWaterIndicator = () => {
    if (needsWater) {
      return (
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
      );
    }
    return null;
  };

  const getHarvestIndicator = () => {
    if (readyToHarvest) {
      return (
        <div className="absolute -top-1 -left-1 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
      );
    }
    return null;
  };

  return (
    <div
      className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 ${getStatusClass()}`}
      style={{
        left: `${Math.max(size/2, Math.min(positionX, (bedDimensions.width * 20) - size/2))}px`,
        top: `${Math.max(size/2, Math.min(positionY, (bedDimensions.height * 20) - size/2))}px`,
        width: `${size}px`,
        height: `${size}px`,
      }}
      title={`${plantType.name} - ${currentStage.name}${needsWater ? ' (needs water)' : ''}${readyToHarvest ? ' (ready to harvest!)' : ''}`}
    >
      {/* Plant Icon/Visual */}
      <div 
        className="w-full h-full flex items-center justify-center text-lg font-bold rounded-full border-2 border-white shadow-sm"
        style={{ 
          backgroundColor: currentStage.visualProperties.color,
          fontSize: `${Math.max(12, size * 0.4)}px`
        }}
      >
        {currentStage.visualProperties.icon || plantType.icon}
      </div>

      {/* Status Indicators */}
      {getWaterIndicator()}
      {getHarvestIndicator()}

      {/* Plant Count Indicator */}
      {plant.quantity > 1 && (
        <div className="absolute -bottom-1 -right-1 bg-earth-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
          {plant.quantity}
        </div>
      )}
    </div>
  );
}