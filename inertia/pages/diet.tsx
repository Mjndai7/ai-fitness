<<<<<<< Updated upstream
import React, { useEffect, useState } from 'react'

import { Salad, Fish, Beef } from 'lucide-react'
import AuthLayout from '~/layouts/auth'
import { Head } from '@inertiajs/react'
import { CalorieIntake } from '~/components/diets/02/components-calorie-intake'
import { CreateMealPlan } from '~/components/diets/02/components-create-meal-plan'
import { DailyCalorieTarget } from '~/components/diets/02/components-daily-calorie-target'
import { Macronutrients } from '~/components/diets/02/components-macronutrients'
import { NutritionalTip } from '~/components/diets/02/components-nutritional-tip'
import { RecentMeals } from '~/components/diets/02/components-recent-meals'

import { BMIScale } from '~/components/diets/02/components-bmi-scale'
import { WaterIntake } from '~/components/diets/02/components-water-intake'
import { HeaderCardDiet } from '~/components/diets/02/ActivityCardDiets'

export default function Diet(props: { user: { id: number; firstName: string } }) {
  const [meals, setMeals] = useState([])

  // Placeholder data - in a real app, this would come from a state management solution or API
  const calorieGoal = 2000
  const caloriesConsumed = 1500
  const macros = { carbs: 50, protein: 30, fats: 20 }
  const waterIntake = 6
  const waterGoal = 8
  const recentMeals = [
    { name: 'Grilled Chicken Salad', calories: 350, icon: Salad },
    { name: 'Salmon with Quinoa', calories: 420, icon: Fish },
    { name: 'Beef Stir Fry', calories: 380, icon: Beef },
  ]
  const bmi = 22.5
  const bmiCategory = 'Normal weight'
  const [currentDate, setCurrentDate] = useState('')

  useEffect(() => {
    const date = new Date()
    const options = { day: 'numeric', month: 'long' }
    const formattedDate = date.toLocaleDateString(undefined, options)
    setCurrentDate(formattedDate)
  }, [])
=======

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { toast } from "~/components/ui/use-toast";
import { Button } from "~/components/ui/button";
import WaterIntake from "~/components/diets/02/components-water-intake";
import MealPlanner from "~/components/diets/02/mealPlanner";
import { ensureValidAuth, logoutUser } from "~/lib/authApi";

interface Meal {
  id?: string;
  name: string;
  calories: number;
  proteins: number;
  carbs: number;
  fats: number;
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  day: string;
}

interface DietData {
  meals: Meal[];
  waterIntake: number;
}

export default function Page() {
  const [dietData, setDietData] = useState<DietData>({ meals: [], waterIntake: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthAndFetchData();
  }, []);

  const checkAuthAndFetchData = async () => {
    try {
      await ensureValidAuth();
      await fetchDietData();
    } catch (error) {
      console.error("Authentication failed:", error);
      window.location.href = "/login";
    }
  };

  const fetchDietData = async () => {
    setIsLoading(true);
    try {
      const response = await api.get("/diet");
      console.log("Fetched diet data:", response.data);
      setDietData({
        meals: response.data.meals || [],
        waterIntake: response.data.waterIntake || 0,
      });
    } catch (error) {
      console.error("Error fetching diet data:", error);
      handleApiError(error, "Failed to fetch diet data. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddMeal = async (newMeal: Meal) => {
    try {
      const response = await api.post("/diet/meals", newMeal);
      setDietData((prevData) => ({
        ...prevData,
        meals: [...prevData.meals, response.data],
      }));
      toast({
        title: "Success",
        description: "Meal added successfully.",
      });
    } catch (error) {
      handleApiError(error, "Failed to add meal. Please try again.");
    }
  };
>>>>>>> Stashed changes

  const handleUpdateMeal = async (updatedMeal: Meal) => {
    try {
      const response = await api.put(`/diet/meals/${updatedMeal.id}`, updatedMeal);
      setDietData((prevData) => ({
        ...prevData,
        meals: prevData.meals.map((meal) =>
          meal.id === response.data.id ? response.data : meal
        ),
      }));
      toast({
        title: "Success",
        description: "Meal updated successfully.",
      });
    } catch (error) {
      handleApiError(error, "Failed to update meal. Please try again.");
    }
  };

  const handleDeleteMeal = async (mealToDelete: Meal) => {
    try {
      await api.delete(`/diet/meals/${mealToDelete.id}`);
      setDietData((prevData) => ({
        ...prevData,
        meals: prevData.meals.filter((meal) => meal.id !== mealToDelete.id),
      }));
      toast({
        title: "Success",
        description: "Meal deleted successfully.",
      });
    } catch (error) {
      handleApiError(error, "Failed to delete meal. Please try again.");
    }
  };

  const handleWaterIntakeChange = async (newIntake: number) => {
    try {
      await api.put("/diet/water-intake", { waterIntake: newIntake });
      setDietData((prevData) => ({
        ...prevData,
        waterIntake: newIntake,
      }));
      toast({
        title: "Success",
        description: "Water intake updated successfully.",
      });
    } catch (error) {
      handleApiError(error, "Failed to update water intake. Please try again.");
    }
  };

  const handleLogout = () => {
    logoutUser();
    window.location.href = "/login";
  };

  const handleApiError = (error: any, defaultMessage: string) => {
    if (error.response && error.response.status === 401) {
      console.log("Unauthorized. Redirecting to login...");
      window.location.href = "/login";
    } else {
      toast({
        title: "Error",
        description: error.response?.data?.message || defaultMessage,
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
<<<<<<< Updated upstream
    <AuthLayout>
      <Head title="diet" />

      <section className=" w-full h-screen ">
        <div className="pl-6 mb-4 lg:mb-0">
          <h1 className="text-3xl font-semibold">
            🍽️ Welcome to Your Diet Dashboard, {props.user.firstName}!
          </h1>
          <p className="text-lg">Today is {currentDate}</p>
        </div>

        <div className="p-4 space-y-4 lg:flex lg:space-x-4 lg:space-y-0">
          <main className="lg:flex-grow space-y-4">
            <HeaderCardDiet />
            <div className="w-full flex col gap-4">
              <DailyCalorieTarget calorieGoal={calorieGoal} />
              <CalorieIntake caloriesConsumed={caloriesConsumed} calorieGoal={calorieGoal} />

              <WaterIntake waterIntake={waterIntake} waterGoal={waterGoal} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Macronutrients macros={macros} />
              <CreateMealPlan meals={meals} setMeals={setMeals} />
            </div>

            
          </main>

          <aside className="lg:w-1/4 space-y-4">
            <BMIScale bmi={bmi} bmiCategory={bmiCategory} />
            <RecentMeals recentMeals={recentMeals} />
            <NutritionalTip />
          </aside>
        </div>
      </section>
    </AuthLayout>
  )
=======
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Diet Tracker</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Meals</CardTitle>
          </CardHeader>
          <CardContent>
            <MealPlanner
              meals={dietData.meals}
              onAddMeal={handleAddMeal}
              onUpdateMeal={handleUpdateMeal}
              onDeleteMeal={handleDeleteMeal}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Water Intake</CardTitle>
          </CardHeader>
          <CardContent>
            <WaterIntake
              currentIntake={dietData.waterIntake}
              onWaterIntakeChange={handleWaterIntakeChange}
            />
          </CardContent>
        </Card>
      </div>
      <Button onClick={handleLogout} className="mt-4">
        Logout
      </Button>
    </div>
  );
>>>>>>> Stashed changes
}

