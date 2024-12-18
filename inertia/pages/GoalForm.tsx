import React, { useState, useEffect } from 'react';

interface GoalFormProps {
  goal?: any;
  onSubmit: (data: any) => void;
}

const GoalForm: React.FC<GoalFormProps> = ({ goal, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    goalCategory: 'diets',
    goalDetails: '',
    targetCalories: 0,
    currentCalories: 0,
    targetCaloriesBurnt: 0,
    targetRepsDistance: 0,
  });

  // Populate form data if editing an existing goal
  useEffect(() => {
    if (goal) {
      setFormData({
        name: goal.name,
        goalCategory: goal.goalCategory,
        goalDetails: goal.goalDetails || '',
        targetCalories: goal.targetCalories || 0,
        currentCalories: goal.currentCalories || 0,
        targetCaloriesBurnt: goal.targetCaloriesBurnt || 0,
        targetRepsDistance: goal.targetRepsDistance || 0,
      });
    }
  }, [goal]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData); // Pass the form data to the parent component or API
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Goal Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          required
        />
      </div>

      <div>
        <label htmlFor="goalCategory">Goal Category</label>
        <select
          id="goalCategory"
          name="goalCategory"
          value={formData.goalCategory}
          onChange={handleInputChange}
        >
          <option value="diets">Diets</option>
          <option value="challenges">Challenges</option>
        </select>
      </div>

      <div>
        <label htmlFor="goalDetails">Goal Details</label>
        <textarea
          id="goalDetails"
          name="goalDetails"
          value={formData.goalDetails}
          onChange={handleInputChange}
        />
      </div>

      <div>
        <label htmlFor="targetCalories">Target Calories</label>
        <input
          type="number"
          id="targetCalories"
          name="targetCalories"
          value={formData.targetCalories}
          onChange={handleInputChange}
        />
      </div>

      <div>
        <label htmlFor="currentCalories">Current Calories</label>
        <input
          type="number"
          id="currentCalories"
          name="currentCalories"
          value={formData.currentCalories}
          onChange={handleInputChange}
        />
      </div>

      <div>
        <label htmlFor="targetCaloriesBurnt">Target Calories Burnt</label>
        <input
          type="number"
          id="targetCaloriesBurnt"
          name="targetCaloriesBurnt"
          value={formData.targetCaloriesBurnt}
          onChange={handleInputChange}
        />
      </div>

      <div>
        <label htmlFor="targetRepsDistance">Target Reps/Distance</label>
        <input
          type="number"
          id="targetRepsDistance"
          name="targetRepsDistance"
          value={formData.targetRepsDistance}
          onChange={handleInputChange}
        />
      </div>

      <button type="submit">Save Goal</button>
    </form>
  );
};

export default GoalForm;
