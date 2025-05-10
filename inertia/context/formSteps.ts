export const formSteps = [
  {
    title: "Personal Information",
    fields: [
      {
        name: "firstName",
        label: "What is your first name?",
        type: "text",
        required: true,
        helperText: "We'd love to know what to call you",
      },
      {
        name: "lastName",
        label: "What is your last name?",
        type: "text",
        required: true,
        helperText: "Your last name helps us personalize your experience",
      },
    ],
  },
  {
    title: "Contact Information",
    fields: [
      {
        name: "email",
        label: "What is your email address?",
        type: "email",
        required: true,
        helperText: "We'll send your workout plans here",
      },
      {
        name: "whatsapp",
        label: "What is your WhatsApp number? (Include country code)",
        type: "tel",
        required: true,
        helperText: "For quick updates and motivation messages",
      },
    ],
  },
  {
    title: "Basic Details",
    fields: [
      {
        name: "gender",
        label: "What is your gender?",
        type: "radio",
        options: ["Male", "Female"],
        required: true,
        helperText: "This helps us tailor your fitness journey",
      },
      {
        name: "dob",
        label: "What is your date of birth?",
        type: "date",
        required: true,
        helperText: "Your age helps us customize your workout intensity",
      },
      {
        name: "age",
        label: "What is your age?",
        type: "number",
        required: true,
        helperText: "This helps us tailor your fitness program",
      },
    ],
  },
  {
    title: "Weight Goals",
    fields: [
      {
        name: "currentWeight",
        label: "What is your current weight?",
        type: "number",
        required: true,
        helperText: "This helps us track your progress",
      },
      {
        name: "targetWeight",
        label: "What is your target weight?",
        type: "number",
        required: true,
        helperText: "We'll help you work towards this goal",
      },
    ],
  },
  {
    title: "Activity Level",
    fields: [
      {
        name: "activityLevel",
        label: "What is your activity level?",
        type: "radio",
        options: ["Sedentary", "Light", "Moderate", "Active", "Very Active"],
        required: true,
        helperText: "This helps us determine your calorie needs",
      },
    ],
  },
  {
    title: "Equipment",
    fields: [
      {
        name: "hasEquipment",
        label: "Do you have exercise equipment?",
        type: "radio",
        options: ["Yes", "No"],
        required: true,
        helperText: "We have plenty of equipment-free workouts if needed",
      },
    ],
  },
  {
    title: "Exercise Habits",
    fields: [
      {
        name: "doesExercise",
        label: "Do you regularly exercise?",
        type: "radio",
        options: ["Yes", "No"],
        required: true,
        helperText: "We'll meet you where you are in your fitness journey",
      },
    ],
  },
  {
    title: "Exercise Preferences",
    fields: [
      {
        name: "preferredExercise",
        label: "What type of exercise do you prefer?",
        type: "radio",
        options: ["Cardio", "Strength Training", "Flexibility", "Balance"],
        required: true,
        helperText: "Choose what you enjoy most",
      },
    ],
  },
  {
    title: "Fitness Goals",
    fields: [
      {
        name: "primaryFocus",
        label: "What is your primary fitness goal?",
        type: "radio",
        options: ["Lose Weight", "Build Muscle", "Keep Fit"],
        required: true,
        helperText: "We'll design your program around this goal",
      },
    ],
  },
  {
    title: "Dietary Information",
    fields: [
      {
        name: "dietaryPreference",
        label: "What is your dietary preference?",
        type: "radio",
        options: ['balance diet', 'lowcarb', 'high protein', 'vegetarian', 'vegan', 'paleo', 'keto'],
        required: true,
        helperText: "This helps us recommend appropriate meal plans",
      },
      {
        name: "nutritionChallenge",
        label: "What is your biggest nutrition challenge?",
        type: "checkbox", // or use "multi-select" if supported
        options: ["Portion Control", "Emotional Eating", "Snacking", "Meal Planning", "Time for Cooking"],
        required: true,
        helperText: "We'll provide strategies to overcome this challenge",
      },
      {
        name: "foodAllergiesIntolerances",
        label: "Do you have any food allergies or intolerances?",
        type: "checkbox", // or use "multi-select" if supported
        options: ['none','dairy','eggs', 'nuts', 'soy', 'wheat', 'shellfish', 'gluten', 'lactose'],
        required: false,
        helperText: "Please list any foods you need to avoid"
      },      
    ],
  },
  {
    title: "Health Restrictions",
    fields: [
      {
        name: "restrictions",
        label: "Do you have any physical restrictions or injuries?",
        type: "text",
        required: false,
        helperText: "Let us know so we can adapt your workouts accordingly",
      },
    ],
  },
  {
    title: "Additional Notes",
    fields: [
      {
        name: "notes",
        label: "Is there anything else you'd like us to know?",
        type: "textarea",
        required: false,
        helperText: "Any additional information that might help us serve you better",
      },
    ],
  },
  {
    title: "Referral",
    fields: [
      {
        name: "myBuddyReferrer",
        label: "How did you hear about MyBuddy?",
        type: "radio",
        options: [
          'social media',
          'community chat/forum',
          'search engine',
          'referral',
          'other',
        ],
        required: true,
        helperText: "This helps us understand how to reach more people like you",
      },
    ],
  },
  {
    title: "Terms & Privacy",
    fields: [
      {
        name: "privacyPolicyAccepted",
        label: "I accept the Privacy Policy",
        type: "checkbox",
        required: true,
        helperText: "We take your privacy seriously",
      },
      {
        name: "termsAccepted",
        label: "I accept the Terms & Conditions",
        type: "checkbox",
        required: true,
        helperText: "Almost there! Just one more step to start your fitness journey",
      },
    ],
  },
]