export function estimateCaloriesBurned(exercise: string, duration: number, weight: number = 70): number {
    // MET values for common exercises (rough estimates)
    const metValues: { [key: string]: number } = {
      'Running': 10,
      'Cycling': 8,
      'Swimming': 7,
      'Walking': 3.5,
      'Weight Lifting': 3.5,
      // Add more exercises as needed
    };
  
    const met = metValues[exercise] || 3; // Default to 3 if exercise not found
    
    // Calorie estimation formula: calories = MET * weight in kg * duration in hours
    const caloriesBurned = met * weight * (duration / 60);
    
    return Math.round(caloriesBurned);
  }
  
  