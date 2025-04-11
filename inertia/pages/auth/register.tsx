'use client'

import { useState } from 'react'
import { Head, Link, useForm } from '@inertiajs/react'
import GuestLayout from '~/layouts/guest'
import { formSteps } from '~/context/formSteps'
import FormInput from '~/components/formInput'

export default function SignUp() {
  const [step, setStep] = useState(0)
  const [questionIndex, setQuestionIndex] = useState(0) // Tracks individual question in a step

  // ✅ Ensure all fields exist in `useForm`
  const auth = useForm({
    firstName: '',
    lastName: '',
    email: '',
    whatsapp: '',
    gender: '',
    dob: '',
    currentWeight: '',
    targetWeight: '',
    age: '',
    activityLevel: '',
    hasEquipment: '',
    doesExercise: '',
    foodAllergiesIntolerances: [],
    dietaryPreferences: '',
    nutritionChallenges: [],
    preferredExercise: '',
    primaryFocus: '',
    termsAccepted: false,
    privacyPolicyAccepted: false,
  })

  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  // ✅ Fix: Ensure all field types update correctly
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, type, value, checked, multiple } = e.target

    if (multiple) {
      const selectedValues = Array.from(
        (e.target as HTMLSelectElement).selectedOptions,
        (option) => option.value.toLowerCase() // ✅ Convert to lowercase
      )
      auth.setData(name, selectedValues)
    } else if (type === 'checkbox') {
      auth.setData(name, checked)
    } else {
      auth.setData(name, value.toLowerCase()) // ✅ Ensure single value fields are lowercase
    }
  }

  const validateField = (field: string) => {
    const fieldConfig = formSteps.flatMap((step) => step.fields).find((f) => f.name === field)
    if (fieldConfig?.required && touched[field] && !auth.data[field]) {
      return `${fieldConfig.label} is required`
    }
    return ''
  }

  const handleNextQuestion = () => {
    const currentStepFields = formSteps[step].fields
    if (questionIndex < currentStepFields.length - 1) {
      setQuestionIndex(questionIndex + 1)
    } else if (step < formSteps.length - 1) {
      setStep(step + 1)
      setQuestionIndex(0)
    }
  }

  const handlePreviousQuestion = () => {
    if (questionIndex > 0) {
      setQuestionIndex(questionIndex - 1)
    } else if (step > 0) {
      setStep(step - 1)
      setQuestionIndex(formSteps[step - 1].fields.length - 1)
    }
  }

  // ✅ Fix: Ensure `auth.post` sends ALL data
  const registerUser = async (e: React.FormEvent) => {
    e.preventDefault()

    console.log('Submitting Data:', auth.data) // ✅ Debugging before sending

    auth.post('/register', {
      preserveScroll: true,
      onSuccess: () => alert('User registered successfully!'),
      onError: (errors) => console.error('Submission Errors:', errors),
    })
  }

  const currentField = formSteps[step].fields[questionIndex]

  return (
    <GuestLayout>
      <Head title="Create Account" />
      <form className="space-y-6 px-8 md:px-4 max-w-md mx-auto text-center" onSubmit={registerUser}>
        <h1 className="text-3xl font-bold">{formSteps[step].title}</h1>

        {/* ✅ Progress Indicator */}
        <div className="relative h-2 w-full bg-gray-300 rounded-full mt-4">
          <div
            className="absolute h-2 bg-orange-500 rounded-full"
            style={{
              width: `${
                (step * 100) / formSteps.length +
                (questionIndex * 100) / (formSteps[step].fields.length * formSteps.length)
              }%`,
            }}
          />
        </div>

        {/* ✅ Current Question */}
        <FormInput
          key={currentField.name}
          name={currentField.name}
          label={currentField.label}
          type={currentField.type}
          value={auth.data[currentField.name]}
          options={currentField.options}
          onChange={handleChange}
          onBlur={() => handleBlur(currentField.name)}
          error={validateField(currentField.name)}
        />

        {/* ✅ Navigation Buttons */}
        <div className="flex justify-between">
          {step > 0 || questionIndex > 0 ? (
            <button
              type="button"
              onClick={handlePreviousQuestion}
              className="bg-white text-gray-700 font-bold py-2 px-4 rounded-lg"
            >
              Previous
            </button>
          ) : (
            <div></div>
          )}
          {step === formSteps.length - 1 && questionIndex === formSteps[step].fields.length - 1 ? (
            <button
              type="submit"
              className="bg-primary-500 text-white font-bold py-2 px-4 rounded-lg ml-auto"
            >
              Create Account
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextQuestion}
              className="bg-primary-500 text-white font-bold py-2 px-5 rounded-lg ml-auto"
            >
              Next
            </button>
          )}
        </div>

        {/* ✅ Sign-in Link */}
        <div className="flex items-center justify-center">
          <Link href="/login">
            Already registered? <span className="text-orange-300">Sign in</span>
          </Link>
        </div>
      </form>
    </GuestLayout>
  )
}
