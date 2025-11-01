export interface Goal {
  id: string;
  type: string;
  target: number;
  current: number;
  unit: string;
}

export interface Exercise {
  name: string;
  description: string;
  instructions: string[];
  muscle_focus: string[];
  image_url?: string;
}

export interface MealLog {
  id: string;
  description: string;
  calories?: number;
  protein?: number;
  carbs?: number;
  fats?: number;
  feedback?: string;
  date: Date;
}

export interface ProgressRecord {
  date: string;
  value: number;
}

export interface WorkoutExercise {
  name: string;
  sets: string;
  reps: string;
  notes: string;
  focus: string;
}

export interface WorkoutDay {
  day: number;
  title: string;
  muscleGroups: string;
  exercises: WorkoutExercise[];
}
