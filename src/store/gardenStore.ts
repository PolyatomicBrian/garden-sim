import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Garden, Bed, Plant, PlantType, WeatherData, CareTask, GardenState } from '../types';
import { plantTypes } from '../data/plantTypes';

interface GardenStore extends GardenState {
  // Actions
  createGarden: (name: string, location: string, zipCode: string) => void;
  updateGarden: (garden: Partial<Garden>) => void;
  addBed: (bed: Omit<Bed, 'id'>) => void;
  updateBed: (bedId: string, updates: Partial<Bed>) => void;
  removeBed: (bedId: string) => void;
  addPlant: (bedId: string, plant: Omit<Plant, 'id'>) => void;
  updatePlant: (plantId: string, updates: Partial<Plant>) => void;
  removePlant: (plantId: string) => void;
  waterPlant: (plantId: string) => void;
  harvestPlant: (plantId: string) => void;
  setWeather: (weather: WeatherData) => void;
  addCareTask: (task: Omit<CareTask, 'id'>) => void;
  completeCareTask: (taskId: string) => void;
  removeCareTask: (taskId: string) => void;
  getPlantById: (plantId: string) => Plant | undefined;
  getPlantType: (typeId: string) => PlantType | undefined;
  getBedById: (bedId: string) => Bed | undefined;
}

export const useGardenStore = create<GardenStore>()(
  persist(
    (set, get) => ({
      currentGarden: undefined,
      plantTypes,
      weather: undefined,
      careTasks: [],

      createGarden: (name: string, location: string, zipCode: string) => {
        const garden: Garden = {
          id: crypto.randomUUID(),
          name,
          location,
          zipCode,
          beds: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set({ currentGarden: garden });
      },

      updateGarden: (updates: Partial<Garden>) => {
        const { currentGarden } = get();
        if (currentGarden) {
          set({
            currentGarden: {
              ...currentGarden,
              ...updates,
              updatedAt: new Date(),
            },
          });
        }
      },

      addBed: (bedData: Omit<Bed, 'id'>) => {
        const { currentGarden } = get();
        if (currentGarden) {
          const bed: Bed = {
            ...bedData,
            id: crypto.randomUUID(),
          };
          set({
            currentGarden: {
              ...currentGarden,
              beds: [...currentGarden.beds, bed],
              updatedAt: new Date(),
            },
          });
        }
      },

      updateBed: (bedId: string, updates: Partial<Bed>) => {
        const { currentGarden } = get();
        if (currentGarden) {
          set({
            currentGarden: {
              ...currentGarden,
              beds: currentGarden.beds.map(bed =>
                bed.id === bedId ? { ...bed, ...updates } : bed
              ),
              updatedAt: new Date(),
            },
          });
        }
      },

      removeBed: (bedId: string) => {
        const { currentGarden } = get();
        if (currentGarden) {
          set({
            currentGarden: {
              ...currentGarden,
              beds: currentGarden.beds.filter(bed => bed.id !== bedId),
              updatedAt: new Date(),
            },
          });
        }
      },

      addPlant: (bedId: string, plantData: Omit<Plant, 'id'>) => {
        const { currentGarden } = get();
        if (currentGarden) {
          const plant: Plant = {
            ...plantData,
            id: crypto.randomUUID(),
          };
          
          set({
            currentGarden: {
              ...currentGarden,
              beds: currentGarden.beds.map(bed =>
                bed.id === bedId
                  ? { ...bed, plants: [...bed.plants, plant] }
                  : bed
              ),
              updatedAt: new Date(),
            },
          });
        }
      },

      updatePlant: (plantId: string, updates: Partial<Plant>) => {
        const { currentGarden } = get();
        if (currentGarden) {
          set({
            currentGarden: {
              ...currentGarden,
              beds: currentGarden.beds.map(bed => ({
                ...bed,
                plants: bed.plants.map(plant =>
                  plant.id === plantId ? { ...plant, ...updates } : plant
                ),
              })),
              updatedAt: new Date(),
            },
          });
        }
      },

      removePlant: (plantId: string) => {
        const { currentGarden } = get();
        if (currentGarden) {
          set({
            currentGarden: {
              ...currentGarden,
              beds: currentGarden.beds.map(bed => ({
                ...bed,
                plants: bed.plants.filter(plant => plant.id !== plantId),
              })),
              updatedAt: new Date(),
            },
          });
        }
      },

      waterPlant: (plantId: string) => {
        get().updatePlant(plantId, { lastWatered: new Date() });
      },

      harvestPlant: (plantId: string) => {
        get().updatePlant(plantId, { harvestedDate: new Date() });
      },

      setWeather: (weather: WeatherData) => {
        set({ weather });
      },

      addCareTask: (taskData: Omit<CareTask, 'id'>) => {
        const task: CareTask = {
          ...taskData,
          id: crypto.randomUUID(),
        };
        set(state => ({
          careTasks: [...state.careTasks, task],
        }));
      },

      completeCareTask: (taskId: string) => {
        set(state => ({
          careTasks: state.careTasks.map(task =>
            task.id === taskId ? { ...task, completed: true } : task
          ),
        }));
      },

      removeCareTask: (taskId: string) => {
        set(state => ({
          careTasks: state.careTasks.filter(task => task.id !== taskId),
        }));
      },

      getPlantById: (plantId: string) => {
        const { currentGarden } = get();
        if (!currentGarden) return undefined;
        
        for (const bed of currentGarden.beds) {
          const plant = bed.plants.find(p => p.id === plantId);
          if (plant) return plant;
        }
        return undefined;
      },

      getPlantType: (typeId: string) => {
        return get().plantTypes.find(type => type.id === typeId);
      },

      getBedById: (bedId: string) => {
        const { currentGarden } = get();
        return currentGarden?.beds.find(bed => bed.id === bedId);
      },
    }),
    {
      name: 'garden-storage',
    }
  )
);