
import React, { useState } from 'react';
import { Goal } from '../types';

interface GoalSetterProps {
  addGoal: (goal: Omit<Goal, 'id'>) => void;
}

export const GoalSetter: React.FC<GoalSetterProps> = ({ addGoal }) => {
  const [goalType, setGoalType] = useState('Weight Loss');
  const [currentValue, setCurrentValue] = useState('');
  const [targetValue, setTargetValue] = useState('');
  const [unit, setUnit] = useState('kg');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const current = parseFloat(currentValue);
    const target = parseFloat(targetValue);
    if (isNaN(current) || isNaN(target)) {
      // Basic validation
      alert("Please enter valid numbers for current and target values.");
      return;
    }
    addGoal({
      type: goalType,
      current,
      target,
      unit,
    });
    // Reset form
    setCurrentValue('');
    setTargetValue('');
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const newType = e.target.value;
      setGoalType(newType);
      if(newType === 'Weight Loss' || newType === 'Muscle Gain') {
          setUnit('kg');
      } else {
          setUnit('kg Bench Press');
      }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Set a New Goal</h1>
      <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="goalType" className="block text-sm font-medium text-gray-700 mb-1">Goal Type</label>
            <select
              id="goalType"
              value={goalType}
              onChange={handleTypeChange}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
            >
              <option>Weight Loss</option>
              <option>Muscle Gain</option>
              <option>Increase Strength</option>
              <option>Improve Endurance</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="currentValue" className="block text-sm font-medium text-gray-700 mb-1">Current Value</label>
              <input
                type="number"
                id="currentValue"
                value={currentValue}
                onChange={(e) => setCurrentValue(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>
             <div>
              <label htmlFor="targetValue" className="block text-sm font-medium text-gray-700 mb-1">Target Value</label>
              <input
                type="number"
                id="targetValue"
                value={targetValue}
                onChange={(e) => setTargetValue(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>
          </div>
          
           <div>
              <label htmlFor="unit" className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
              <input
                type="text"
                id="unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="e.g., kg, km, reps"
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
          >
            Add Goal
          </button>
        </form>
      </div>
    </div>
  );
};
