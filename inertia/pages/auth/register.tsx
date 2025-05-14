'use client'

import type React from 'react'

import { useState, useEffect } from 'react'
import { Head, Link, useForm } from '@inertiajs/react'
import GuestLayout from '~/layouts/guest'
import { formSteps } from '~/context/formSteps'
import FormInput from '~/components/formInput'
import { ChevronLeft, Check } from 'lucide-react'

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
    age: '',
    currentWeight: '',
    targetWeight: '',
    activityLevel: '',
    hasEquipment: '',
    doesExercise: '',
    preferredExercise: '',
    primaryFocus: '',
    dietaryPreference: '',
    nutritionChallenge: [],
    foodAllergiesIntolerances: [],
    restrictions: '',
    notes: '',
    myBuddyReferrer: '',
    privacyPolicyAccepted: false,
    termsAccepted: false,
  })

  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  // Update the handleChange function to preserve the exact case for myBuddyRefer
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, type, value, checked } = e.target as HTMLInputElement

    if (type === 'checkbox') {
      // Handle multi-select checkboxes (arrays)
      if (Array.isArray(value)) {
        auth.setData(name, value)
      } else {
        auth.setData(name, checked)
      }

      // Special handling for restrictions checkbox
      if (name === 'hasRestrictions' && !checked) {
        auth.setData('restrictionDetails', '')
      }
    } else if ((e.target as HTMLSelectElement).multiple) {
      const selectedValues = Array.from(
        (e.target as HTMLSelectElement).selectedOptions,
        (option) => option.value
      )
      auth.setData(name, selectedValues)
    } else {
      // Important: For myBuddyReferrer, we preserve the exact value without any transformation
      if (name === 'myBuddyReferrer') {
        auth.setData(name, value)
        console.log(`Setting myBuddyReferrer to: "${value}"`) // Debug log
      } else {
        auth.setData(name, value.toLowerCase())
      }
    }
  }

  const validateField = (field: string) => {
    const fieldConfig = formSteps.flatMap((step) => step.fields).find((f) => f.name === field)
    if (fieldConfig?.required && touched[field] && !auth.data[field]) {
      return `${fieldConfig.label} is required`
    }

    // Special validation for restrictions details
    if (
      field === 'hasRestrictions' &&
      auth.data.hasRestrictions &&
      !auth.data.restrictionDetails &&
      touched.restrictionDetails
    ) {
      return 'Please provide details about your restrictions'
    }

    return ''
  }

  const handleNextQuestion = () => {
    const currentField = formSteps[step].fields[questionIndex]

    // Mark current field as touched
    setTouched((prev) => ({ ...prev, [currentField.name]: true }))

    // Validate current field
    const error = validateField(currentField.name)
    if (error) {
      return // Don't proceed if there's an error
    }

    // Special validation for restrictions
    if (currentField.name === 'hasRestrictions' && auth.data.hasRestrictions) {
      setTouched((prev) => ({ ...prev, restrictionDetails: true }))
      if (!auth.data.restrictionDetails) {
        return // Don't proceed if restriction details are required but empty
      }
    }

    const currentStepFields = formSteps[step].fields
    if (questionIndex < currentStepFields.length - 1) {
      setQuestionIndex(questionIndex + 1)
    } else if (step < formSteps.length - 1) {
      setStep(step + 1)
      setQuestionIndex(0)
    }

    // Scroll to top for better UX
    window.scrollTo(0, 0)
  }

  const handlePreviousQuestion = () => {
    if (questionIndex > 0) {
      setQuestionIndex(questionIndex - 1)
    } else if (step > 0) {
      setStep(step - 1)
      setQuestionIndex(formSteps[step - 1].fields.length - 1)
    }

    // Scroll to top for better UX
    window.scrollTo(0, 0)
  }

  // Add this function to extract and log the allowed choices from the error message
  const logErrorDetails = (errors: any) => {
    console.error('Submission Errors:', errors)

    // Check if there's an error for myBuddyRefer and it has meta information
    if (errors.myBuddyRefer && errors.myBuddyRefer.meta && errors.myBuddyRefer.meta.choices) {
      console.log('Allowed myBuddyRefer values:', errors.myBuddyRefer.meta.choices)
      // Store the allowed values in localStorage for future reference
      localStorage.setItem('allowedReferValues', JSON.stringify(errors.myBuddyRefer.meta.choices))
    }
  }

  // Update the registerUser function to use our new error logging
  const registerUser = async (e: React.FormEvent) => {
    e.preventDefault()

    // Log the data being submitted for debugging
    console.log('Submitting Data:', auth.data)

    // Map form data to match backend expectations
    const formData = {
      ...auth.data,
      // Add any specific transformations needed for the backend
    }

    auth.post('/register', {
      preserveScroll: true,
      onSuccess: () => {
        console.log('Registration successful!')
        alert('User registered successfully!')
      },
      onError: (errors) => {
        console.error('Registration failed:', errors)
        logErrorDetails(errors)
      },
    })
  }

  // Add this useEffect to check for stored allowed values
  useEffect(() => {
    const storedValues = localStorage.getItem('allowedReferValues')
    if (storedValues) {
      try {
        const allowedValues = JSON.parse(storedValues)
        console.log('Using stored allowed refer values:', allowedValues)
        // You could update your form options here if needed
      } catch (e) {
        console.error('Error parsing stored refer values')
      }
    }
  }, [])

  const currentField = formSteps[step].fields[questionIndex]

  // Calculate total questions for progress bar
  const totalQuestions = formSteps.reduce((acc, step) => acc + step.fields.length, 0)
  const currentQuestionNumber =
    formSteps.slice(0, step).reduce((acc, s) => acc + s.fields.length, 0) + questionIndex + 1
  const progress = (currentQuestionNumber / totalQuestions) * 100

  return (
    <GuestLayout>
      <Head title="Create Account" />
      <div className="w-full mx-auto bg-white rounded-md overflow-hidden">
        <div className=" pb-3 pt-5 px-5">
          <h1 className="text-xl font-medium text-center text-gray-800">{formSteps[step].title}</h1>
          <div className="w-full bg-gray-100 h-1 rounded-full mt-4">
            <div
              className="bg-brand h-1 rounded-full transition-all duration-300 ease-in-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-xs text-gray-400 text-center mt-1">
            Question {currentQuestionNumber} of {totalQuestions}
          </div>
        </div>

        <form className=" space-y-5" onSubmit={registerUser}>
          {/* Current Question */}
          <FormInput
            field={currentField}
            value={auth.data[currentField.name]}
            onChange={handleChange}
            onBlur={() => handleBlur(currentField.name)}
            error={validateField(currentField.name)}
          />

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-2">
            {step > 0 || questionIndex > 0 ? (
              <button
                type="button"
                onClick={handlePreviousQuestion}
                className="flex items-center gap-1 bg-white border border-gray-200 text-gray-600 font-normal py-2 px-3 rounded-md hover:bg-gray-50 transition-colors text-sm"
              >
                <ChevronLeft className="h-3.5 w-3.5" /> Previous
              </button>
            ) : (
              <div></div>
            )}

            {step === formSteps.length - 1 &&
            questionIndex === formSteps[step].fields.length - 1 ? (
              <button
                type="submit"
                className="flex items-center gap-1 bg-gray-800 hover:bg-gray-700 text-white font-normal py-2 px-3 rounded-md transition-colors text-sm"
              >
                <div className="rounded">
                  <img
                    src="/icons/btn-white.svg?height=5&width=5"
                    alt="Person lifting weights"
                    className="object-cover w-8 h-6 opacity-80 rounded"
                  />
                </div>
                Create Account
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNextQuestion}
                className="flex items-center gap-1 bg-gray-800 hover:bg-gray-700 text-white font-normal py-1 pl-1 pr-3 rounded transition-colors text-md hover:text-brand"
              >
                <div className="rounded">
                  <img
                    src="/icons/btn.svg?height=5&width=5"
                    alt="Person lifting weights"
                    className="object-cover w-8 h-6 opacity-80 rounded mr-2"
                  />
                </div>
                Next
              </button>
            )}
          </div>
        </form>

        {/* Sign-in Link */}
        <div className="flex items-center justify-center p-5 pt-2 border-t border-gray-100">
          <Link
            href="/login"
            className="text-gray-500 hover:text-gray-700 transition-colors text-sm"
          >
            Already registered? <span className="text-gray-700 font-medium">Sign in</span>
          </Link>
        </div>
      </div>
    </GuestLayout>
  )
}
