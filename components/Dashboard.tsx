
import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Goal, ProgressRecord } from '../types';
import { geminiService } from '../services/geminiService';

interface DashboardProps {
  goals: Goal[];
  progress: ProgressRecord[];
  addProgress: (value: number) => void;
}

interface DailyChallenge {
    title: string;
    description: string;
}

const GoalCard: React.FC<{ goal: Goal }> = ({ goal }) => {
    const progressPercentage = ((goal.current - goal.target) / (goal.current - goal.target + (goal.target - goal.current > 0 ? goal.target-goal.current : goal.current-goal.target)))*100;
    const progressMade = Math.abs(goal.current - (goal.type.includes('Loss') ? goal.target : goal.target));
    const initialDifference = Math.abs(goal.current - goal.target + progressMade);
    const percentage = initialDifference > 0 ? (progressMade / initialDifference) * 100 : 0;
    
    // Quick fix for percentage calculation for different goal types
    let displayPercentage:number;
    if (goal.type.includes('Loss')) { // e.g. from 82 to 75. progressMade = 7, initialDiff = 7. 100%? No.
        const startWeight = goal.current + progressMade;
        displayPercentage = ((startWeight - goal.current) / (startWeight - goal.target)) * 100;
    } else { // Increase. e.g. from 85 to 100. current 85, target 100.
        const startStrength = goal.current - progressMade;
        displayPercentage = ((goal.current - startStrength) / (goal.target-startStrength))*100;
    }
    
    displayPercentage = Math.min(100, Math.max(0, displayPercentage));


    return (
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <h3 className="font-bold text-lg text-gray-700">{goal.type}</h3>
            <p className="text-sm text-gray-500">{goal.unit}</p>
            <div className="flex justify-between items-baseline my-3">
                <span className="text-3xl font-bold text-green-600">{goal.current}</span>
                <span className="text-gray-500">Target: {goal.target}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="bg-green-500 h-2.5 rounded-full" style={{ width: `${displayPercentage}%` }}></div>
            </div>
        </div>
    );
};


const ProgressTracker: React.FC<{ progress: ProgressRecord[], addProgress: (value: number) => void }> = ({ progress, addProgress }) => {
    const [newValue, setNewValue] = useState('');
    const latestValue = progress.length > 0 ? progress[progress.length-1].value : 0;
    
    const handleAddProgress = (e: React.FormEvent) => {
        e.preventDefault();
        const numValue = parseFloat(newValue);
        if(!isNaN(numValue)) {
            addProgress(numValue);
            setNewValue('');
        }
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 mt-6">
            <h3 className="font-bold text-xl text-gray-700 mb-4">Track Your Progress</h3>
             <form onSubmit={handleAddProgress} className="flex items-center space-x-2 mb-4">
                <input 
                    type="number"
                    step="0.1"
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    placeholder={`Current: ${latestValue} kg`}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors">Log</button>
            </form>
            <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                    <LineChart data={progress} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis domain={['dataMin - 2', 'dataMax + 2']} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="value" stroke="#10B981" strokeWidth={2} activeDot={{ r: 8 }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};


export const Dashboard: React.FC<DashboardProps> = ({ goals, progress, addProgress }) => {
  const [challenge, setChallenge] = useState<DailyChallenge | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchChallenge = async () => {
      setIsLoading(true);
      if (goals.length > 0) {
        const result = await geminiService.generateDailyChallenge(goals);
        setChallenge(result);
      } else {
        setChallenge({ title: 'Set a Goal!', description: 'Add your first goal to start receiving daily challenges.' });
      }
      setIsLoading(false);
    };
    fetchChallenge();
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [goals]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Your Dashboard</h1>
      
      <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-lg shadow-md">
        {isLoading ? (
            <div className="animate-pulse">
                <div className="h-4 bg-green-300 rounded w-1/4 mb-2"></div>
                <div className="h-3 bg-green-200 rounded w-3/4"></div>
            </div>
        ) : (
            <>
                <h3 className="font-bold flex items-center"><i className="fas fa-star mr-2"></i>Daily Challenge</h3>
                <p><span className="font-semibold">{challenge?.title}:</span> {challenge?.description}</p>
            </>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
          {goals.map(goal => <GoalCard key={goal.id} goal={goal} />)}
      </div>

      {progress.length > 0 && <ProgressTracker progress={progress} addProgress={addProgress} />}

    </div>
  );
};
