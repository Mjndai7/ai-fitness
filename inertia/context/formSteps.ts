export const formSteps = [
  {
    title: "Personal Information",
    fields: [
      { name: "firstName", label: "What is your first name?", type: "text", required: true },
      { name: "lastName", label: "What is your last name?", type: "text", required: true },
      { name: "email", label: "What is your email address?", type: "email", required: true },
      { name: "whatsapp", label: "What is your WhatsApp number? (Include country code)", type: "tel", required: true },
    ],
  },
  {
    title: "Basic Details",
    fields: [
      {
        name: "gender",
        label: "What is your gender?",
        type: "radio",
        options: ["Male", "Female"], // ✅ Matches backend
        required: true,
      },
      { name: "dob", label: "What is your date of birth?", type: "date", required: true },
    ],
  },
  {
    title: "Health & Fitness Profile",
    fields: [
      { name: "age", label: "How old are you?", type: "number", required: true },
      {
        name: "hasEquipment",
        label: "Do you have exercise equipment?",
        type: "radio",
        options: ["yes", "no"], // ✅ Matches backend enum (lowercase)
        required: true,
      },
      {
        name: "doesExercise",
        label: "Do you regularly exercise?",
        type: "radio",
        options: ["yes", "no"], // ✅ Matches backend enum (lowercase)
        required: true,
      },
      {
        name: "restrictions",
        label: "Do you have any physical restrictions or injuries?",
        type: "text",
        required: true,
      },
      {
        name: "notes",
        label: "Any additional notes or comments?",
        type: "textarea",
        required: true,
      },
    ],
  },
  {
    title: "Fitness Preferences",
    fields: [
      {
        name: "preferredExercise",
        label: "What type of exercise do you prefer?",
        type: "dropdown",
        options: ['cardio', 'strength training', 'flexibility', 'balance'],
        required: true,
      },
      {
        name: "primaryFocus",
        label: "What is your primary fitness goal?",
        type: "dropdown",
        options: ['lose weight', 'build muscle', 'keep fit'],
        required: true,
      },
    ],
  },
   {
    title: "privacy Policy",
    fields: [    
      {
        name: "privacyPolicyAccepted",
        label: "I accept the Privacy Policy",
        type: "checkbox",
        required: true,
      },
    ],
  },
    {
    title: "Terms & Privacy",
    fields: [
      {
        name: "termsAccepted",
        label: "I accept the Terms & Conditions",
        type: "checkbox",
        required: true,
      },
    ]
  },
 
];
