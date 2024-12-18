import React, { useEffect, useState } from "react";
import { Head, usePage } from "@inertiajs/react";
import { Inertia } from "@inertiajs/inertia";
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

  useEffect(() => {
    const date = new Date();
    const options: Intl.DateTimeFormatOptions = { day: "numeric", month: "long" };
    setCurrentDate(date.toLocaleDateString(undefined, options));

    // Fetch initial diet data
    const fetchDietData = async () => {
      try {
        Inertia.get(
          `/diets/${user.id}`,
          { date: new Date().toISOString().split("T")[0] }, // YYYY-MM-DD format
          { preserveScroll: true }
        );
      } catch (error) {
        console.error("Error fetching diet data:", error);
      }
    };

    fetchDietData();
  }, [user.id]);

  // Update water intake
  const handleWaterIntakeChange = async (intake: number) => {
    setWaterIntake(intake);

    try {
      Inertia.post(
        `/diets/${user.id}`,
        {
          date: new Date().toISOString().split("T")[0],
          waterIntake: intake,
          meals,
        },
        { preserveScroll: true }
      );
    } catch (error) {
      console.error("Error updating water intake:", error);
    }
  };

  // Add a new meal
  const handleAddMeal = async (newMeal: Meal) => {
    const updatedMeals = [newMeal, ...meals];
    setMeals(updatedMeals);

    try {
      Inertia.post(
        `/diets/${user.id}`,
        {
          date: new Date().toISOString().split("T")[0],
          waterIntake,
          meals: updatedMeals,
        },
        { preserveScroll: true }
      );
    } catch (error) {
      console.error("Error updating meals:", error);
    }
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
