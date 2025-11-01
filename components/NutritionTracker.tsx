
import React, { useState } from 'react';
import { MealLog } from '../types';
import { geminiService } from '../services/geminiService';

interface NutritionTrackerProps {
  mealLogs: MealLog[];
  addMealLog: (log: MealLog) => void;
}

const MealCard: React.FC<{ log: MealLog }> = ({ log }) => (
    <div className="bg-white p-4 rounded-xl shadow-md border border-gray-100">
        <p className="font-semibold text-gray-800">{log.description}</p>
        <p className="text-sm text-gray-500 mt-2">{log.feedback}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 text-center">
            <div>
                <p className="text-xs text-gray-500">Calories</p>
                <p className="font-bold text-green-600">{log.calories?.toFixed(0) ?? 'N/A'}</p>
            </div>
             <div>
                <p className="text-xs text-gray-500">Protein</p>
                <p className="font-bold text-blue-600">{log.protein?.toFixed(1) ?? 'N/A'}g</p>
            </div>
             <div>
                <p className="text-xs text-gray-500">Carbs</p>
                <p className="font-bold text-orange-600">{log.carbs?.toFixed(1) ?? 'N/A'}g</p>
            </div>
             <div>
                <p className="text-xs text-gray-500">Fats</p>
                <p className="font-bold text-purple-600">{log.fats?.toFixed(1) ?? 'N/A'}g</p>
            </div>
        </div>
    </div>
);

export const NutritionTracker: React.FC<NutritionTrackerProps> = ({ mealLogs, addMealLog }) => {
  const [mealDescription, setMealDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealDescription.trim()) return;

    setIsLoading(true);
    const analysis = await geminiService.analyzeMeal(mealDescription);
    const newLog: MealLog = {
      id: new Date().toISOString(),
      description: mealDescription,
      date: new Date(),
      ...analysis,
    };
    addMealLog(newLog);
    setMealDescription('');
    setIsLoading(false);
  };

  const totalCalories = mealLogs.reduce((sum, log) => sum + (log.calories || 0), 0);
  const calorieGoal = 2000; // Example goal

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Nutrition Tracker</h1>
      
      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">Log Your Meal</h3>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={mealDescription}
            onChange={(e) => setMealDescription(e.target.value)}
            placeholder="e.g., Grilled chicken salad with avocado"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors disabled:bg-green-300 flex items-center justify-center"
            disabled={isLoading}
          >
            {isLoading ? <i className="fas fa-spinner fa-spin"></i> : "Analyze Meal"}
          </button>
        </form>
      </div>

       <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Today's Summary</h3>
            <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Calories Consumed</span>
                <span className="font-bold text-lg text-green-600">{totalCalories.toFixed(0)} / {calorieGoal} kcal</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
                <div className="bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full" style={{ width: `${Math.min(100, (totalCalories/calorieGoal)*100)}%` }}></div>
            </div>
        </div>


      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-700">Today's Log</h3>
        {mealLogs.length > 0 ? (
            mealLogs.map(log => <MealCard key={log.id} log={log}/>)
        ) : (
            <p className="text-center text-gray-500 py-8">Log your first meal to see it here!</p>
        )}
      </div>
    </div>
  );
};
