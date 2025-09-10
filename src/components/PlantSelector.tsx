import React, { useState } from 'react';
import { X, Search, Plus } from 'lucide-react';
import { useGardenStore } from '../store/gardenStore';

interface PlantSelectorProps {
  bedId: string;
  onClose: () => void;
}

export default function PlantSelector({ bedId, onClose }: PlantSelectorProps) {
  const { plantTypes, addPlant, getBedById } = useGardenStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPlant, setSelectedPlant] = useState<string | null>(null);
  const [plantingData, setPlantingData] = useState({
    quantity: 1,
    position: { x: 50, y: 50 },
    plantedDate: new Date().toISOString().split('T')[0],
  });

  const bed = getBedById(bedId);
  if (!bed) return null;

  const categories = ['all', 'vegetable', 'herb', 'fruit'];
  
  const filteredPlants = plantTypes.filter(plant => {
    const matchesSearch = plant.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || plant.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const selectedPlantType = plantTypes.find(pt => pt.id === selectedPlant);

  const handlePlantSelect = (plantId: string) => {
    setSelectedPlant(plantId);
  };

  const handleAddPlant = () => {
    if (!selectedPlant) return;

    addPlant(bedId, {
      typeId: selectedPlant,
      plantedDate: new Date(plantingData.plantedDate),
      position: plantingData.position,
      quantity: plantingData.quantity,
    });

    // Reset form
    setSelectedPlant(null);
    setPlantingData({
      quantity: 1,
      position: { x: 50, y: 50 },
      plantedDate: new Date().toISOString().split('T')[0],
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-96 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold text-earth-800">
            Add Plants to {bed.name}
          </h2>
          <button
            onClick={onClose}
            className="text-earth-400 hover:text-earth-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex h-96">
          {/* Plant Selection */}
          <div className="w-1/2 border-r border-earth-200 p-6 overflow-y-auto">
            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-3 w-4 h-4 text-earth-400" />
              <input
                type="text"
                placeholder="Search plants..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-plant-500 focus:border-transparent"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2 mb-4">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-plant-500 text-white'
                      : 'bg-earth-100 text-earth-600 hover:bg-earth-200'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>

            {/* Plant List */}
            <div className="space-y-2">
              {filteredPlants.map(plant => (
                <div
                  key={plant.id}
                  onClick={() => handlePlantSelect(plant.id)}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedPlant === plant.id
                      ? 'border-plant-500 bg-plant-50'
                      : 'border-earth-200 hover:border-earth-300'
                  }`}
                >
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">{plant.icon}</span>
                    <div>
                      <div className="font-medium text-earth-800">{plant.name}</div>
                      <div className="text-sm text-earth-500">
                        {plant.category} • {plant.harvestWindow} days to harvest
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Plant Details & Planting Form */}
          <div className="w-1/2 p-6 overflow-y-auto">
            {selectedPlantType ? (
              <div className="space-y-4">
                {/* Plant Info */}
                <div className="text-center">
                  <div className="text-4xl mb-2">{selectedPlantType.icon}</div>
                  <h3 className="text-xl font-bold text-earth-800">
                    {selectedPlantType.name}
                  </h3>
                  <p className="text-earth-600 text-sm">
                    {selectedPlantType.description}
                  </p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="bg-earth-50 p-2 rounded">
                    <div className="font-medium">Water every</div>
                    <div className="text-earth-600">{selectedPlantType.wateringFrequency} days</div>
                  </div>
                  <div className="bg-earth-50 p-2 rounded">
                    <div className="font-medium">Spacing</div>
                    <div className="text-earth-600">{selectedPlantType.spacing}" apart</div>
                  </div>
                </div>

                {/* Planting Form */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-earth-700 mb-1">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={plantingData.quantity}
                      onChange={(e) => setPlantingData(prev => ({ 
                        ...prev, 
                        quantity: parseInt(e.target.value) || 1 
                      }))}
                      className="w-full px-3 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-plant-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-earth-700 mb-1">
                      Planting Date
                    </label>
                    <input
                      type="date"
                      value={plantingData.plantedDate}
                      onChange={(e) => setPlantingData(prev => ({ 
                        ...prev, 
                        plantedDate: e.target.value 
                      }))}
                      className="w-full px-3 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-plant-500 focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-sm font-medium text-earth-700 mb-1">
                        X Position %
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={plantingData.position.x}
                        onChange={(e) => setPlantingData(prev => ({ 
                          ...prev, 
                          position: { ...prev.position, x: parseInt(e.target.value) || 0 }
                        }))}
                        className="w-full px-3 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-plant-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-earth-700 mb-1">
                        Y Position %
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={plantingData.position.y}
                        onChange={(e) => setPlantingData(prev => ({ 
                          ...prev, 
                          position: { ...prev.position, y: parseInt(e.target.value) || 0 }
                        }))}
                        className="w-full px-3 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-plant-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleAddPlant}
                    className="w-full btn-primary"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Plant {selectedPlantType.name}
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center text-earth-500 mt-12">
                <div className="text-4xl mb-4">🌱</div>
                <p>Select a plant to see details and planting options</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}