'use client'

import { useState } from 'react'
import { Head, Link, useForm } from '@inertiajs/react'
import GuestLayout from '~/layouts/guest'

export default function SignUp() {
  const [step, setStep] = useState(1)
  const [touched, setTouched] = useState({
    firstName: false,
    lastName: false,
    email: false,
    phone: false,
    whatsapp: false,
  })
  const auth = useForm({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    whatsapp: '',
  })

  const validateField = (field: keyof typeof touched) => {
    if (touched[field] && !auth.data[field]) {
      return `${field.charAt(0).toUpperCase() + field.slice(1)} is required`
    }
    return ''
  }

  const handleBlur = (field: keyof typeof touched) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const validateStep = (currentStep: number) => {
    if (currentStep === 1) {
      return !!auth.data.firstName && !!auth.data.lastName
    } else if (currentStep === 2) {
      return !!auth.data.email && !!auth.data.phone && !!auth.data.whatsapp
    }
    return true
  }

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1)
    } else {
      setTouched({
        ...touched,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        whatsapp: true,
      })
    }
  }

  const handlePrevious = () => {
    setStep(step - 1)
  }

  const registerUser = async (e: React.FormEvent) => {
    e.preventDefault()
    if (validateStep(2)) {
      auth.post('/register', {
        onFinish: () => {
          alert('User registered')
        },
      })
    } else {
      setTouched({
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        whatsapp: true,
      })
    }
  }

  return (
    <GuestLayout>
      <Head title="Create account" />

      <form className="space-y-4 px-8 md:px-4 " onSubmit={registerUser} method="post">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Start your journey to wellness</h1>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-3">
              <label htmlFor="firstName">Full name</label>
              <div className="flex flex-col sm:flex-row">
                <div className="w-full sm:w-1/2 sm:pr-2">
                  <input
                    type="text"
                    name="firstName"
                    id="firstName"
                    placeholder="First name"
                    value={auth.data.firstName}
                    onChange={(e) => auth.setData('firstName', e.target.value)}
                    onBlur={() => handleBlur('firstName')}
                    className="w-full py-2 px-2 rounded-lg border border-orange-300 focus:border-orange-300 focus:ring-orange-300 focus:ring-1 focus:ring-opacity-75"
                  />
                  {validateField('firstName') && (
                    <p className="text-red-500 text-sm mt-1">{validateField('firstName')}</p>
                  )}
                </div>
                <div className="w-full sm:w-1/2 sm:pl-2 sm:mt-0">
                  <input
                    type="text"
                    name="lastName"
                    id="lastName"
                    placeholder="Last name"
                    value={auth.data.lastName}
                    onChange={(e) => auth.setData('lastName', e.target.value)}
                    onBlur={() => handleBlur('lastName')}
                    className="w-full py-2 px-2 rounded-lg border border-orange-300 focus:border-orange-300 focus:ring-orange-300 focus:ring-1 focus:ring-opacity-75"
                  />
                  {validateField('lastName') && (
                    <p className="text-red-500 text-sm mt-1">{validateField('lastName')}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="space-y-3">
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                name="email"
                id="email"
                value={auth.data.email}
                onChange={(e) => auth.setData('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                className="w-full py-2 px-2 rounded-lg border border-orange-300 focus:border-orange-300 focus:ring-orange-300 focus:ring-1 focus:ring-opacity-75"
              />
              {validateField('email') && (
                <p className="text-red-500 text-sm mt-1">{validateField('email')}</p>
              )}
            </div>

            <div className="space-y-3">
              <label htmlFor="phone">Phone number</label>
              <input
                type="tel"
                name="phone"
                id="phone"
                value={auth.data.phone}
                onChange={(e) => auth.setData('phone', e.target.value)}
                onBlur={() => handleBlur('phone')}
                className="w-full py-2 px-2 rounded-lg border border-orange-300 focus:border-orange-300 focus:ring-orange-300 focus:ring-1 focus:ring-opacity-75"
              />
              {validateField('phone') && (
                <p className="text-red-500 text-sm mt-1">{validateField('phone')}</p>
              )}
            </div>

            <div className="space-y-3">
              <label htmlFor="whatsapp">WhatsApp phone number</label>
              <input
                type="tel"
                name="whatsapp"
                id="whatsapp"
                value={auth.data.whatsapp}
                onChange={(e) => auth.setData('whatsapp', e.target.value)}
                onBlur={() => handleBlur('whatsapp')}
                className="w-full py-2 px-2 rounded-lg border border-orange-300 focus:border-orange-300 focus:ring-orange-300 focus:ring-1 focus:ring-opacity-75"
              />
              {validateField('whatsapp') && (
                <p className="text-red-500 text-sm mt-1">{validateField('whatsapp')}</p>
              )}
            </div>
          </div>
        )}

        <div className="flex justify-between">
          {step > 1 && (
            <button
              type="button"
              onClick={handlePrevious}
              className="bg-white text-gray-700 font-bold py-2 px-4 rounded-lg"
            >
              Previous
            </button>
          )}
          {step < 2 ? (
            <button
              type="button"
              onClick={handleNext}
              className="bg-primary-500 text-white font-bold py-2 px-5 rounded-lg ml-auto"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              className="bg-primary-500 text-white font-bold py-2  px-4 rounded-lg ml-auto"
            >
              Create account
            </button>
          )}
        </div>
        <div className="flex items-center justify-between">
          <Link href="/login">
            Already registered? <span className="text-orange-300">Sign in</span>
          </Link>
        </div>        
      </form>
    </GuestLayout>
  )
}

