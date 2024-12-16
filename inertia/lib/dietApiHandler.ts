import api from './tokenUnifier'; 

// Interfaces
interface Meal {
  id?: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  name: string;
  calories: number;
  proteins?: number;
  carbs?: number;
  fats?: number;
}

interface DietData {
  id?: string;
  user_id: number;
  date: string;
  waterIntake: number;
  meals: Meal[];
}

// Fetch Diet Data for a User
export const fetchDietData = async (userId: number, date: string): Promise<DietData> => {
  const response = await api.get(`/diets/${userId}`, { params: { date } });
  console.log('Diet data fetched:', response.data);
  return response.data;
};

// Update Diet Data for a User
export const updateDietData = async (userId: number, dietData: DietData): Promise<void> => {
  await api.post(`/diets/${userId}`, dietData);
  console.log('Diet data updated successfully.');
};

// Add a Meal for a User on a Specific Date
export const addMeal = async (userId: number, date: string, meal: Meal): Promise<void> => {
  const dietData = await fetchDietData(userId, date);
  dietData.meals.push(meal);
  await updateDietData(userId, dietData);
  console.log('Meal added successfully.');
};

// Update Water Intake for a Specific Date
export const updateWaterIntake = async (userId: number, date: string, waterIntake: number): Promise<void> => {
  const dietData = await fetchDietData(userId, date);
  dietData.waterIntake = waterIntake;
  await updateDietData(userId, dietData);
  console.log('Water intake updated successfully.');
};
