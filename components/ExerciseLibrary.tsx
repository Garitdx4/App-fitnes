import React, { useState, useEffect, useCallback } from 'react';
import { Exercise } from '../types';
import { geminiService } from '../services/geminiService';

const FilterPanel: React.FC<{ onFilter: (filters: any) => void }> = ({ onFilter }) => {
  const [category, setCategory] = useState('Chest');
  const [location, setLocation] = useState('Gym');
  const [equipment, setEquipment] = useState('Dumbbells');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilter({ category, location, equipment });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow-md border border-gray-100 mb-6 flex flex-wrap gap-4 items-end">
      <div className="flex-grow">
        <label htmlFor="category" className="block text-sm font-medium text-gray-700">Muscle Group</label>
        <select id="category" value={category} onChange={e => setCategory(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md">
          <option>Chest</option>
          <option>Back</option>
          <option>Legs</option>
          <option>Shoulders</option>
          <option>Arms</option>
        </select>
      </div>
       <div className="flex-grow">
        <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
        <select id="location" value={location} onChange={e => setLocation(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md">
          <option>Gym</option>
          <option>Home</option>
          <option>Park</option>
        </select>
      </div>
       <div className="flex-grow">
        <label htmlFor="equipment" className="block text-sm font-medium text-gray-700">Equipment</label>
        <select id="equipment" value={equipment} onChange={e => setEquipment(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md">
          <option>Dumbbells</option>
          <option>Barbell</option>
          <option>Bodyweight</option>
          <option>Machines</option>
           <option>Kettlebells</option>
           <option>Resistance Bands</option>
        </select>
      </div>
      <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors w-full sm:w-auto">Find Exercises</button>
    </form>
  );
};

const ExerciseRoutineItem: React.FC<{
  exercise: Exercise;
  onSelect: () => void;
  isCompleted: boolean;
  onToggleComplete: () => void;
  isCurrent: boolean;
}> = ({ exercise, onSelect, isCompleted, onToggleComplete, isCurrent }) => {
  return (
    <div
      className={`
        flex items-center gap-4 p-4 rounded-xl border transition-all duration-300
        ${isCompleted ? 'bg-green-50 border-green-200 opacity-70' : 'bg-white border-gray-200'}
        ${isCurrent ? 'ring-2 ring-green-500 shadow-lg' : 'shadow-sm'}
      `}
    >
      <div onClick={(e) => { e.stopPropagation(); onToggleComplete(); }} className="cursor-pointer p-2">
        <div
          className={`
            w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all duration-300
            ${isCompleted ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-green-400'}
          `}
        >
          {isCompleted && <i className="fas fa-check text-white"></i>}
        </div>
      </div>
      <div className="flex-grow cursor-pointer" onClick={onSelect}>
        <p className={`font-semibold text-lg ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
          {exercise.name}
        </p>
        <p className={`text-sm ${isCompleted ? 'text-gray-400' : 'text-gray-600'}`}>
          {exercise.muscle_focus.join(', ')}
        </p>
      </div>
      {isCurrent && !isCompleted && (
        <div className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full animate-pulse">
          NEXT UP
        </div>
      )}
      <button onClick={onSelect} className="text-gray-400 hover:text-green-600 p-2">
        <i className="fas fa-info-circle text-xl"></i>
      </button>
    </div>
  );
};

const ExerciseDetailModal: React.FC<{ exercise: Exercise, onClose: () => void }> = ({ exercise, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
        <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
             <div className="sticky top-0 bg-white p-4 border-b flex justify-between items-center z-10">
                 <h2 className="text-2xl font-bold text-gray-800">{exercise.name}</h2>
                <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
            </div>
            <div className="p-6">
                <div className="space-y-4">
                    <div>
                        <h4 className="font-semibold text-lg text-gray-700">Description</h4>
                        <p className="text-gray-600">{exercise.description}</p>
                    </div>
                     <div>
                        <h4 className="font-semibold text-lg text-gray-700">Instructions</h4>
                        <ul className="list-decimal list-inside space-y-2 text-gray-600">
                            {exercise.instructions.map((step, index) => <li key={index}>{step}</li>)}
                        </ul>
                    </div>
                     <div>
                        <h4 className="font-semibold text-lg text-gray-700">Muscle Focus</h4>
                        <div className="flex flex-wrap gap-2 mt-2">
                           {exercise.muscle_focus.map(muscle => <span key={muscle} className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">{muscle}</span>)}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);


export const ExerciseLibrary: React.FC<{ exercises: Exercise[], setExercises: (exercises: Exercise[]) => void }> = ({ exercises, setExercises }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(new Set());

  const fetchExercises = useCallback(async (filters: any) => {
    setIsLoading(true);
    setCompletedExercises(new Set()); // Reset progress
    const result = await geminiService.generateExercises(filters.category, filters.location, filters.equipment);
    setExercises(result);
    setIsLoading(false);
  }, [setExercises]);

  useEffect(() => {
    fetchExercises({ category: 'Chest', location: 'Gym', equipment: 'Dumbbells' });
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleComplete = (exerciseName: string) => {
    setCompletedExercises(prev => {
        const newSet = new Set(prev);
        if (newSet.has(exerciseName)) {
            newSet.delete(exerciseName);
        } else {
            newSet.add(exerciseName);
        }
        return newSet;
    });
  };

  const firstUncompletedIndex = exercises.findIndex(e => !completedExercises.has(e.name));
  const progressPercent = exercises.length > 0 ? (completedExercises.size / exercises.length) * 100 : 0;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Workout Routine</h1>
      <FilterPanel onFilter={fetchExercises} />

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="bg-white p-4 rounded-xl shadow-sm animate-pulse flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-gray-200"></div>
              <div className="flex-grow">
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      ) : exercises.length > 0 ? (
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <div className="mb-4">
                <div className="flex justify-between items-center mb-1">
                    <h3 className="text-xl font-semibold text-gray-700">Today's Workout</h3>
                    <span className="font-semibold text-green-600">{completedExercises.size} / {exercises.length} Done</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-green-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
                </div>
            </div>
            <div className="space-y-3">
              {exercises.map((ex, index) => (
                <ExerciseRoutineItem
                  key={ex.name}
                  exercise={ex}
                  onSelect={() => setSelectedExercise(ex)}
                  isCompleted={completedExercises.has(ex.name)}
                  onToggleComplete={() => handleToggleComplete(ex.name)}
                  isCurrent={index === firstUncompletedIndex}
                />
              ))}
            </div>
            {progressPercent === 100 && (
                <div className="text-center mt-6 p-4 bg-green-100 rounded-lg">
                    <i className="fas fa-trophy text-3xl text-yellow-500 mb-2"></i>
                    <h4 className="text-xl font-bold text-green-800">Workout Complete!</h4>
                    <p className="text-green-700">Great job! You've finished your routine for today.</p>
                </div>
            )}
        </div>
      ) : (
         <p className="text-center text-gray-500 py-8">No exercises found for the selected criteria. Try another combination!</p>
      )}

      {selectedExercise && <ExerciseDetailModal exercise={selectedExercise} onClose={() => setSelectedExercise(null)} />}
    </div>
  );
};