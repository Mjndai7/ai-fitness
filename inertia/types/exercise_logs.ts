export interface ExerciseLog {
  id: number;
  challenge_id?: number;
  goal_id?: number;
  name: string;
  durationMinutes: number;
  caloriesBurnt: number;
  date: string;
  created_at: string;
  updated_at: string;
  challenge?: Challenge;
  goal?: Goal;
}

export interface Goal {
  id: number;
  title: string;
  category: string;
  targetCaloricDeficit?: number;
}

export interface Challenge {
  id: number;
  name: string;
}

export interface ExerciseAnalyzeProps {
  goal: Goal;
  challenge: Challenge | null;
  exerciseLogs: ExerciseLog[];
  totalCaloriesBurnt: number;
  totalDuration: number;
  targetCaloriesBurnt: number;
  progress: {
    caloriesBurnt: number;
  };
  recommendations: string[];
  errors?: Record<string, string>;
}