import React, { useState } from 'react';
import { MapPin, Sprout } from 'lucide-react';
import { useGardenStore } from '../store/gardenStore';

export default function GardenSetup() {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    zipCode: '',
  });
  
  const createGarden = useGardenStore(state => state.createGarden);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.location && formData.zipCode) {
      createGarden(formData.name, formData.location, formData.zipCode);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-plant-50 to-earth-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-plant-100 rounded-full mb-4">
            <Sprout className="w-8 h-8 text-plant-600" />
          </div>
          <h1 className="text-3xl font-bold text-earth-800 mb-2">
            Welcome to Garden Simulator! 🌱
          </h1>
          <p className="text-earth-600">
            Let's create your virtual garden to mirror your real one
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-earth-700 mb-2">
              Garden Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="My Backyard Garden"
              className="w-full px-4 py-3 border border-earth-200 rounded-lg focus:ring-2 focus:ring-plant-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label htmlFor="location" className="block text-sm font-medium text-earth-700 mb-2">
              Location
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="San Francisco, CA"
              className="w-full px-4 py-3 border border-earth-200 rounded-lg focus:ring-2 focus:ring-plant-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label htmlFor="zipCode" className="block text-sm font-medium text-earth-700 mb-2">
              ZIP Code
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3.5 w-5 h-5 text-earth-400" />
              <input
                type="text"
                id="zipCode"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleChange}
                placeholder="94102"
                className="w-full pl-11 pr-4 py-3 border border-earth-200 rounded-lg focus:ring-2 focus:ring-plant-500 focus:border-transparent"
                required
              />
            </div>
            <p className="text-sm text-earth-500 mt-1">
              Used for local weather data to help with plant care
            </p>
          </div>

          <button
            type="submit"
            disabled={!formData.name || !formData.location || !formData.zipCode}
            className="w-full btn-primary py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Create My Garden 🌻
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-earth-500">
          <p>Ready to start growing? Let's design your garden layout next!</p>
        </div>
      </div>
    </div>
  );
}