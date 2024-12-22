import React, { useState } from "react";
import { Head, usePage } from "@inertiajs/react"
import AuthLayout from "~/layouts/auth";
import { HeaderCardDiet } from "~/components/diets/02/ActivityCardDiets";
import WaterIntake from "~/components/diets/02/components-water-intake";
import EnergySummary from "~/components/diets/02/energySummery";
import MealPlanner from "~/components/diets/02/mealPlanner";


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
  const { user, initialMeals, initialWaterIntake } = usePage().props as unknown as {
    user: { id: number; firstName: string };
    initialMeals: Meal[];
    initialWaterIntake: number;
  };

  const [meals, setMeals] = useState<Meal[]>(initialMeals || []);
  const [waterIntake, setWaterIntake] = useState(initialWaterIntake || 0);
  const [currentDate, setCurrentDate] = useState("");

  const mealTypes = ["breakfast", "lunch", "dinner", "snack"];

    function handleAddMeal(_meal: Meal): void {
    throw new Error("Function not implemented.");
  }

  function handleWaterIntakeChange(intake: number): void {
    throw new Error("Function not implemented.");
  }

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

            <div>
              <MealPlanner
                onAddMeal={handleAddMeal}
                meals={meals}
                mealTypes={mealTypes}
              />
            </div>

            <div className="flex flex-col gap-4">
              <WaterIntake
                currentIntake={waterIntake}
                onWaterIntakeChange={handleWaterIntakeChange}
              />
            </div>

            <EnergySummary meals={meals} />
          </main>
        </div>
      </section>
    </AuthLayout>
  );
}
