import React, { useState } from "react";
import { Head, usePage } from "@inertiajs/react"
import AuthLayout from "~/layouts/auth";
import { HeaderCardDiet } from "~/components/diets/02/ActivityCardDiets";
import WaterIntake from "~/components/diets/02/components-water-intake";
import MealPlanner from "~/components/diets/02/mealPlanner";
import mealData from "~/components/diets/02/meal-data.json";

type Meal = {
  id?: string;
  type: "breakfast" | "lunch" | "dinner" | "snack";
  name: string;
  calories: number;
  proteins?: number;
  carbs?: number;
  fats?: number;
};

export default function Diet() {
  const { user, initialWaterIntake } = usePage().props as unknown as {
    user: { id: number; firstName: string };
    initialWaterIntake: number;
  };

  const typedMealData = mealData as unknown as {
    mealCombinations: {
      name: string;
      items: string[];
      calories: number;
      carbs: number;
      protein: number;
      fats: number;
    }[];
    singleMealLogs: {
      name: string;
      calories: number;
      carbs: number;
      protein: number;
      fats: number;
    }[];
    suggestedMeals: {
      [key: string]: Meal[];
    };
  };

  const [meals, setMeals] = useState<Meal[]>(typedMealData.userMeals);
  const [waterIntake, setWaterIntake] = useState(initialWaterIntake || 0);
  const currentDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const handleDeleteMeal = (mealToDelete: Meal) => {
    setMeals(meals.filter((meal) => meal.id !== mealToDelete.id));
  };

  const handleUpdateMeal = (updatedMeal: Meal) => {
    setMeals(meals.map((meal) => (meal.id === updatedMeal.id ? updatedMeal : meal)));
  };

  const handleWaterIntakeChange = (intake: number) => {
    setWaterIntake(intake);
  };

  return (
    <AuthLayout>
      <Head title="Diet" />
      <section className="w-full h-screen p-4">
        <div className="pl-6 mb-4 lg:mb-0">
          <h1 className="text-3xl font-semibold">
            🍽️ Welcome to Your Diet Dashboard, {user.firstName}!
          </h1>
          <p className="text-lg">Today is {currentDate}</p>
        </div>

        <div className="space-y-4 lg:flex lg:space-x-4 lg:space-y-0">
          <main className="lg:flex-grow space-y-4">
            <HeaderCardDiet />

            <MealPlanner
              initialMeals={meals}
              onDeleteMeal={handleDeleteMeal}
              onUpdateMeal={handleUpdateMeal}
            />

            <WaterIntake
              currentIntake={waterIntake}
              onWaterIntakeChange={handleWaterIntakeChange}
            />
          </main>
        </div>
      </section>
    </AuthLayout>
  );
}

