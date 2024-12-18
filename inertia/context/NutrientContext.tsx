import React, { createContext, useState, useContext, ReactNode } from 'react';

interface Meal {
  name: string;
  calories: number;
  carbs: number;
  protein: number;
  fats: number;
  type: string;
  date: Date;
}

interface Nutrients {
  calories: number;
  carbs: number;
  protein: number;
  fats: number;
}

interface NutrientContextType {
  meals: Meal[];
  nutrients: Nutrients;
  addMeal: (meal: Meal) => void;
  deleteMeal: (mealToDelete: Meal) => void;
  updateNutrients: () => void;
}

const NutrientContext = createContext<NutrientContextType | undefined>(undefined);

export function NutrientProvider({ children }: { children: ReactNode }) {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [nutrients, setNutrients] = useState<Nutrients>({
    calories: 0,
    carbs: 0,
    protein: 0,
    fats: 0,
  });

  const addMeal = (meal: Meal) => {
    setMeals(prevMeals => [...prevMeals, meal]);
    updateNutrients();
  };

  const deleteMeal = (mealToDelete: Meal) => {
    setMeals(prevMeals => prevMeals.filter(meal => meal !== mealToDelete));
    updateNutrients();
  };

  const updateNutrients = () => {
    const newNutrients = meals.reduce(
      (total, meal) => ({
        calories: total.calories + meal.calories,
        carbs: total.carbs + meal.carbs,
        protein: total.protein + meal.protein,
        fats: total.fats + meal.fats,
      }),
      { calories: 0, carbs: 0, protein: 0, fats: 0 }
    );
    setNutrients(newNutrients);
  };

  return (
    <NutrientContext.Provider value={{ meals, nutrients, addMeal, deleteMeal, updateNutrients }}>
      {children}
    </NutrientContext.Provider>
  );
}

export function useNutrients() {
  const context = useContext(NutrientContext);
  if (context === undefined) {
    throw new Error('useNutrients must be used within a NutrientProvider');
  }
  return context;
}

