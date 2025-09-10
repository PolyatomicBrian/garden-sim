import React, { useState } from 'react';
import { Plus, Square, Settings } from 'lucide-react';
import { useGardenStore } from '../store/gardenStore';
import BedDesigner from './BedDesigner';
import PlantSelector from './PlantSelector';
import PlantRenderer from './PlantRenderer';

export default function GardenCanvas() {
  const { currentGarden, addBed } = useGardenStore();
  const [isAddingBed, setIsAddingBed] = useState(false);
  const [selectedBed, setSelectedBed] = useState<string | null>(null);
  const [showPlantSelector, setShowPlantSelector] = useState(false);

  if (!currentGarden) return null;

  const handleAddBed = () => {
    setIsAddingBed(true);
  };

  const handleBedCreated = (bedData: any) => {
    addBed(bedData);
    setIsAddingBed(false);
  };

  const handleBedClick = (bedId: string) => {
    setSelectedBed(bedId);
    setShowPlantSelector(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-earth-800">Garden Design</h1>
          <p className="text-earth-600 mt-1">
            Design your garden layout and manage your plants
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button
            onClick={handleAddBed}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Bed
          </button>
          <button className="btn-secondary">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </button>
        </div>
      </div>

      {/* Garden Canvas */}
      <div className="card">
        <div className="garden-grid min-h-96 p-8 relative overflow-auto">
          {currentGarden.beds.length === 0 ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Square className="w-16 h-16 text-earth-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-earth-600 mb-2">
                  No garden beds yet
                </h3>
                <p className="text-earth-500 mb-4">
                  Start by adding your first garden bed
                </p>
                <button
                  onClick={handleAddBed}
                  className="btn-primary"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create First Bed
                </button>
              </div>
            </div>
          ) : (
            <>
              {currentGarden.beds.map(bed => (
                <div
                  key={bed.id}
                  className="absolute border-2 border-earth-400 bg-earth-100 hover:bg-earth-200 transition-colors duration-200 cursor-pointer rounded-lg shadow-md"
                  style={{
                    left: `${bed.position.x * 20}px`,
                    top: `${bed.position.y * 20}px`,
                    width: `${bed.dimensions.width * 20}px`,
                    height: `${bed.dimensions.height * 20}px`,
                  }}
                  onClick={() => handleBedClick(bed.id)}
                >
                  {/* Bed Label */}
                  <div className="absolute -top-6 left-0 text-sm font-medium text-earth-700 bg-white px-2 py-1 rounded shadow-sm">
                    {bed.name}
                  </div>
                  
                  {/* Plants in bed */}
                  <div className="relative w-full h-full p-2">
                    {bed.plants.map(plant => (
                      <PlantRenderer
                        key={plant.id}
                        plant={plant}
                        bedDimensions={bed.dimensions}
                      />
                    ))}
                  </div>
                  
                  {/* Plant count indicator */}
                  {bed.plants.length > 0 && (
                    <div className="absolute -bottom-6 right-0 text-xs text-earth-600 bg-white px-2 py-1 rounded shadow-sm">
                      {bed.plants.length} plants
                    </div>
                  )}
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      {/* Bed Designer Modal */}
      {isAddingBed && (
        <BedDesigner
          onSave={handleBedCreated}
          onCancel={() => setIsAddingBed(false)}
        />
      )}

      {/* Plant Selector Modal */}
      {showPlantSelector && selectedBed && (
        <PlantSelector
          bedId={selectedBed}
          onClose={() => {
            setShowPlantSelector(false);
            setSelectedBed(null);
          }}
        />
      )}
    </div>
  );
}