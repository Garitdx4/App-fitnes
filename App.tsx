import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { ExerciseLibrary } from './components/ExerciseLibrary';
import { NutritionTracker } from './components/NutritionTracker';
import { GoalSetter } from './components/GoalSetter';
import { MyRoutine } from './components/MyRoutine';
import { Goal, Exercise, MealLog, ProgressRecord } from './types';
import { Page } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.DASHBOARD);
  const [goals, setGoals] = useState<Goal[]>([
    { id: '1', type: 'Weight Loss', target: 75, current: 82, unit: 'kg' },
    { id: '2', type: 'Increase Strength', target: 100, current: 85, unit: 'kg Bench Press' },
  ]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [mealLogs, setMealLogs] = useState<MealLog[]>([]);
  const [progress, setProgress] = useState<ProgressRecord[]>([
    { date: '2023-10-01', value: 85 },
    { date: '2023-10-08', value: 84 },
    { date: '2023-10-15', value: 83.5 },
    { date: '2023-10-22', value: 83 },
    { date: '2023-10-29', value: 82 },
  ]);

  const addGoal = (goal: Omit<Goal, 'id'>) => {
    const newGoal = { ...goal, id: new Date().toISOString() };
    setGoals(prev => [...prev, newGoal]);
    setCurrentPage(Page.DASHBOARD);
  };

  const addMealLog = (log: MealLog) => {
    setMealLogs(prev => [...prev, log]);
  };

  const addProgress = (value: number) => {
    const newRecord: ProgressRecord = { date: new Date().toISOString().split('T')[0], value };
    setProgress(prev => [...prev, newRecord]);
    
    const weightGoal = goals.find(g => g.type === 'Weight Loss');
    if (weightGoal) {
      setGoals(goals.map(g => g.id === weightGoal.id ? {...g, current: value} : g));
    }
  };


  const renderPage = () => {
    switch (currentPage) {
      case Page.DASHBOARD:
        return <Dashboard goals={goals} progress={progress} addProgress={addProgress}/>;
      case Page.EXERCISES:
        return <ExerciseLibrary exercises={exercises} setExercises={setExercises} />;
      case Page.NUTRITION:
        return <NutritionTracker mealLogs={mealLogs} addMealLog={addMealLog} />;
      case Page.GOALS:
        return <GoalSetter addGoal={addGoal} />;
      case Page.MY_ROUTINE:
        return <MyRoutine />;
      default:
        return <Dashboard goals={goals} progress={progress} addProgress={addProgress} />;
    }
  };

  const activeGoal = useMemo(() => {
    if(goals.length > 0) return goals[0];
    return null;
  }, [goals]);


  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <Header setCurrentPage={setCurrentPage} />
      <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;