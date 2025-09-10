import React, { useState } from 'react';
import { Search, Clock, Droplets, Ruler } from 'lucide-react';
import { useGardenStore } from '../store/gardenStore';

export default function PlantLibrary() {
  const { plantTypes } = useGardenStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPlant, setSelectedPlant] = useState<string | null>(null);

  const categories = ['all', 'vegetable', 'herb', 'fruit'];
  
  const filteredPlants = plantTypes.filter(plant => {
    const matchesSearch = plant.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || plant.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const selectedPlantType = plantTypes.find(pt => pt.id === selectedPlant);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-earth-800">Plant Library</h1>
        <p className="text-earth-600 mt-1">
          Learn about different plants and their growing requirements
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Plant List */}
        <div className="lg:w-1/2">
          <div className="card">
            {/* Search & Filter */}
            <div className="mb-6">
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

              <div className="flex flex-wrap gap-2">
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
            </div>

            {/* Plant Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredPlants.map(plant => (
                <div
                  key={plant.id}
                  onClick={() => setSelectedPlant(plant.id)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                    selectedPlant === plant.id
                      ? 'border-plant-500 bg-plant-50 shadow-md'
                      : 'border-earth-200 hover:border-earth-300 hover:shadow-sm'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-2">{plant.icon}</div>
                    <h3 className="font-semibold text-earth-800">{plant.name}</h3>
                    <p className="text-sm text-earth-500 capitalize">{plant.category}</p>
                    
                    <div className="mt-3 flex justify-center space-x-4 text-xs text-earth-600">
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {plant.harvestWindow}d
                      </div>
                      <div className="flex items-center">
                        <Droplets className="w-3 h-3 mr-1" />
                        {plant.wateringFrequency}d
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Plant Details */}
        <div className="lg:w-1/2">
          <div className="card h-fit sticky top-6">
            {selectedPlantType ? (
              <div>
                {/* Header */}
                <div className="text-center mb-6">
                  <div className="text-6xl mb-3">{selectedPlantType.icon}</div>
                  <h2 className="text-2xl font-bold text-earth-800 mb-2">
                    {selectedPlantType.name}
                  </h2>
                  <p className="text-earth-600">{selectedPlantType.description}</p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-earth-50 p-3 rounded-lg">
                    <div className="flex items-center text-earth-600 mb-1">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="text-sm font-medium">Harvest Time</span>
                    </div>
                    <div className="text-lg font-bold text-earth-800">
                      {selectedPlantType.harvestWindow} days
                    </div>
                  </div>
                  
                  <div className="bg-earth-50 p-3 rounded-lg">
                    <div className="flex items-center text-earth-600 mb-1">
                      <Droplets className="w-4 h-4 mr-2" />
                      <span className="text-sm font-medium">Water Every</span>
                    </div>
                    <div className="text-lg font-bold text-earth-800">
                      {selectedPlantType.wateringFrequency} days
                    </div>
                  </div>
                  
                  <div className="bg-earth-50 p-3 rounded-lg">
                    <div className="flex items-center text-earth-600 mb-1">
                      <Ruler className="w-4 h-4 mr-2" />
                      <span className="text-sm font-medium">Spacing</span>
                    </div>
                    <div className="text-lg font-bold text-earth-800">
                      {selectedPlantType.spacing}"
                    </div>
                  </div>
                  
                  <div className="bg-earth-50 p-3 rounded-lg">
                    <div className="flex items-center text-earth-600 mb-1">
                      <span className="text-sm font-medium">Category</span>
                    </div>
                    <div className="text-lg font-bold text-earth-800 capitalize">
                      {selectedPlantType.category}
                    </div>
                  </div>
                </div>

                {/* Growth Stages */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-earth-800 mb-3">Growth Stages</h3>
                  <div className="space-y-3">
                    {selectedPlantType.growthStages.map((stage, index) => (
                      <div key={index} className="flex items-center p-3 bg-earth-50 rounded-lg">
                        <div 
                          className="w-8 h-8 rounded-full flex items-center justify-center text-sm mr-3"
                          style={{ backgroundColor: stage.visualProperties.color }}
                        >
                          {stage.visualProperties.icon || selectedPlantType.icon}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-earth-800">{stage.name}</div>
                          <div className="text-sm text-earth-600">{stage.description}</div>
                        </div>
                        <div className="text-sm text-earth-500">
                          Day {stage.daysFromPlanting}+
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Care Instructions */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-earth-800 mb-3">Care Instructions</h3>
                  <ul className="space-y-2">
                    {selectedPlantType.careInstructions.map((instruction, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-plant-500 mr-2">•</span>
                        <span className="text-earth-700">{instruction}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Companion Plants */}
                {selectedPlantType.companionPlants.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-earth-800 mb-3">
                      Companion Plants
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedPlantType.companionPlants.map(companionId => {
                        const companion = plantTypes.find(pt => pt.id === companionId);
                        return companion ? (
                          <div
                            key={companionId}
                            className="flex items-center bg-plant-50 px-3 py-1 rounded-full border border-plant-200"
                          >
                            <span className="mr-2">{companion.icon}</span>
                            <span className="text-sm font-medium text-plant-700">
                              {companion.name}
                            </span>
                          </div>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center text-earth-500 py-12">
                <div className="text-6xl mb-4">🌱</div>
                <h3 className="text-lg font-semibold mb-2">Select a Plant</h3>
                <p>Choose a plant from the library to see detailed information about growing requirements and care instructions.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}