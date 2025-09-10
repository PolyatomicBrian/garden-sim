import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Droplets, Sun, AlertCircle, CheckCircle } from 'lucide-react';
import { useGardenStore } from '../store/gardenStore';
import { useWeather } from '../hooks/useWeather';
import { needsWatering, isReadyForHarvest, getPlantHealthScore } from '../utils/plantUtils';

export default function Dashboard() {
  const { currentGarden, plantTypes, careTasks } = useGardenStore();
  const { weather, loading: weatherLoading } = useWeather(currentGarden?.zipCode);

  if (!currentGarden) return null;

  const allPlants = currentGarden.beds.flatMap(bed => bed.plants);
  const plantsNeedingWater = allPlants.filter(plant => {
    const plantType = plantTypes.find(pt => pt.id === plant.typeId);
    return plantType && needsWatering(plant, plantType);
  });
  
  const plantsReadyToHarvest = allPlants.filter(plant => {
    const plantType = plantTypes.find(pt => pt.id === plant.typeId);
    return plantType && isReadyForHarvest(plant, plantType);
  });

  const pendingTasks = careTasks.filter(task => !task.completed);
  const gardenHealthScore = allPlants.length > 0 
    ? Math.round(allPlants.reduce((sum, plant) => {
        const plantType = plantTypes.find(pt => pt.id === plant.typeId);
        return sum + (plantType ? getPlantHealthScore(plant, plantType) : 0);
      }, 0) / allPlants.length)
    : 100;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-earth-800">
            Welcome back! 🌱
          </h1>
          <p className="text-earth-600 mt-1">
            {currentGarden.name} • {currentGarden.location}
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0">
          <div className="text-right">
            <div className="text-2xl font-bold text-plant-600">{gardenHealthScore}%</div>
            <div className="text-sm text-earth-500">Garden Health</div>
          </div>
        </div>
      </div>

      {/* Weather Widget */}
      <div className="card">
        <h2 className="text-lg font-semibold text-earth-800 mb-4">
          <Sun className="inline-block w-5 h-5 mr-2" />
          Today's Weather
        </h2>
        
        {weatherLoading ? (
          <div className="text-earth-500">Loading weather data...</div>
        ) : weather ? (
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-earth-800">
                {weather.current.temperature}°F
              </div>
              <div className="text-earth-600">{weather.current.description}</div>
            </div>
            <div className="text-right">
              <div className="text-earth-600">Humidity: {weather.current.humidity}%</div>
              <div className="text-earth-600">
                Yesterday's rain: {weather.rainfall.yesterday}"
              </div>
            </div>
          </div>
        ) : (
          <div className="text-earth-500">Weather data unavailable</div>
        )}
      </div>

      {/* Garden Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <Droplets className="w-8 h-8 text-blue-500 mr-3" />
            <div>
              <div className="text-2xl font-bold text-earth-800">
                {plantsNeedingWater.length}
              </div>
              <div className="text-earth-600">Need Water</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <CheckCircle className="w-8 h-8 text-green-500 mr-3" />
            <div>
              <div className="text-2xl font-bold text-earth-800">
                {plantsReadyToHarvest.length}
              </div>
              <div className="text-earth-600">Ready to Harvest</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <Calendar className="w-8 h-8 text-purple-500 mr-3" />
            <div>
              <div className="text-2xl font-bold text-earth-800">
                {pendingTasks.length}
              </div>
              <div className="text-earth-600">Care Tasks</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <AlertCircle className="w-8 h-8 text-orange-500 mr-3" />
            <div>
              <div className="text-2xl font-bold text-earth-800">
                {allPlants.length}
              </div>
              <div className="text-earth-600">Total Plants</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Watering Checklist */}
        <div className="card">
          <h3 className="text-lg font-semibold text-earth-800 mb-4">
            Plants Needing Water Today
          </h3>
          {plantsNeedingWater.length > 0 ? (
            <div className="space-y-2">
              {plantsNeedingWater.slice(0, 5).map(plant => {
                const plantType = plantTypes.find(pt => pt.id === plant.typeId);
                return (
                  <div key={plant.id} className="flex items-center justify-between p-2 bg-blue-50 rounded-lg">
                    <div className="flex items-center">
                      <span className="text-lg mr-2">{plantType?.icon}</span>
                      <span className="text-earth-700">{plantType?.name}</span>
                    </div>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      Water
                    </button>
                  </div>
                );
              })}
              {plantsNeedingWater.length > 5 && (
                <div className="text-earth-500 text-sm">
                  +{plantsNeedingWater.length - 5} more plants
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-4 text-earth-500">
              All plants are well watered! 💧
            </div>
          )}
          
          <Link 
            to="/garden" 
            className="block mt-4 text-center btn-primary"
          >
            View Garden
          </Link>
        </div>

        {/* Harvest Ready */}
        <div className="card">
          <h3 className="text-lg font-semibold text-earth-800 mb-4">
            Ready for Harvest
          </h3>
          {plantsReadyToHarvest.length > 0 ? (
            <div className="space-y-2">
              {plantsReadyToHarvest.slice(0, 5).map(plant => {
                const plantType = plantTypes.find(pt => pt.id === plant.typeId);
                return (
                  <div key={plant.id} className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
                    <div className="flex items-center">
                      <span className="text-lg mr-2 animate-sparkle">{plantType?.icon}</span>
                      <span className="text-earth-700">{plantType?.name}</span>
                    </div>
                    <button className="text-green-600 hover:text-green-800 text-sm font-medium">
                      Harvest
                    </button>
                  </div>
                );
              })}
              {plantsReadyToHarvest.length > 5 && (
                <div className="text-earth-500 text-sm">
                  +{plantsReadyToHarvest.length - 5} more plants
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-4 text-earth-500">
              No plants ready yet. Keep growing! 🌱
            </div>
          )}
          
          <Link 
            to="/garden" 
            className="block mt-4 text-center btn-secondary"
          >
            Check Garden
          </Link>
        </div>
      </div>
    </div>
  );
}