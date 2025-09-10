import React, { useState } from 'react';
import { X, Save, RotateCcw } from 'lucide-react';

interface BedDesignerProps {
  onSave: (bedData: {
    name: string;
    dimensions: { width: number; height: number };
    position: { x: number; y: number };
    plants: [];
  }) => void;
  onCancel: () => void;
}

export default function BedDesigner({ onSave, onCancel }: BedDesignerProps) {
  const [bedData, setBedData] = useState({
    name: '',
    width: 4,
    height: 4,
    x: 5,
    y: 5,
  });

  const presetSizes = [
    { label: '4x4 ft', width: 4, height: 4 },
    { label: '4x8 ft', width: 4, height: 8 },
    { label: '4x12 ft', width: 4, height: 12 },
    { label: '8x8 ft', width: 8, height: 8 },
  ];

  const handlePresetClick = (preset: typeof presetSizes[0]) => {
    setBedData(prev => ({
      ...prev,
      width: preset.width,
      height: preset.height,
    }));
  };

  const handleSave = () => {
    if (!bedData.name) return;
    
    onSave({
      name: bedData.name,
      dimensions: { width: bedData.width, height: bedData.height },
      position: { x: bedData.x, y: bedData.y },
      plants: [],
    });
  };

  const handleReset = () => {
    setBedData({
      name: '',
      width: 4,
      height: 4,
      x: 5,
      y: 5,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-96 overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold text-earth-800">Design New Bed</h2>
          <button
            onClick={onCancel}
            className="text-earth-400 hover:text-earth-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Bed Name */}
          <div>
            <label className="block text-sm font-medium text-earth-700 mb-2">
              Bed Name
            </label>
            <input
              type="text"
              value={bedData.name}
              onChange={(e) => setBedData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., Tomato Bed, Herb Corner"
              className="w-full px-3 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-plant-500 focus:border-transparent"
            />
          </div>

          {/* Preset Sizes */}
          <div>
            <label className="block text-sm font-medium text-earth-700 mb-2">
              Preset Sizes
            </label>
            <div className="grid grid-cols-2 gap-2">
              {presetSizes.map(preset => (
                <button
                  key={preset.label}
                  onClick={() => handlePresetClick(preset)}
                  className={`p-2 rounded-lg border text-sm font-medium transition-colors ${
                    bedData.width === preset.width && bedData.height === preset.height
                      ? 'border-plant-500 bg-plant-50 text-plant-700'
                      : 'border-earth-200 hover:border-earth-300'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Dimensions */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-earth-700 mb-2">
                Width (feet)
              </label>
              <input
                type="number"
                min="1"
                max="20"
                value={bedData.width}
                onChange={(e) => setBedData(prev => ({ ...prev, width: parseInt(e.target.value) || 1 }))}
                className="w-full px-3 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-plant-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-earth-700 mb-2">
                Height (feet)
              </label>
              <input
                type="number"
                min="1"
                max="20"
                value={bedData.height}
                onChange={(e) => setBedData(prev => ({ ...prev, height: parseInt(e.target.value) || 1 }))}
                className="w-full px-3 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-plant-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Position */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-earth-700 mb-2">
                X Position
              </label>
              <input
                type="number"
                min="0"
                max="50"
                value={bedData.x}
                onChange={(e) => setBedData(prev => ({ ...prev, x: parseInt(e.target.value) || 0 }))}
                className="w-full px-3 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-plant-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-earth-700 mb-2">
                Y Position
              </label>
              <input
                type="number"
                min="0"
                max="50"
                value={bedData.y}
                onChange={(e) => setBedData(prev => ({ ...prev, y: parseInt(e.target.value) || 0 }))}
                className="w-full px-3 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-plant-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Preview */}
          <div>
            <label className="block text-sm font-medium text-earth-700 mb-2">
              Preview
            </label>
            <div className="bg-earth-50 p-4 rounded-lg border-2 border-dashed border-earth-200">
              <div 
                className="bg-earth-200 border-2 border-earth-400 rounded"
                style={{
                  width: `${Math.min(bedData.width * 8, 120)}px`,
                  height: `${Math.min(bedData.height * 8, 80)}px`,
                }}
              >
                <div className="text-xs text-earth-600 p-1 text-center">
                  {bedData.width}' × {bedData.height}'
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between p-6 border-t bg-earth-50">
          <button
            onClick={handleReset}
            className="btn-secondary"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </button>
          
          <div className="flex space-x-3">
            <button
              onClick={onCancel}
              className="px-4 py-2 text-earth-600 hover:text-earth-800 font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!bedData.name}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4 mr-2" />
              Create Bed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}