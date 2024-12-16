<<<<<<< Updated upstream
=======
import { useState } from 'react'
>>>>>>> Stashed changes
import { Head, Link, useForm } from '@inertiajs/react'
import GuestLayout from '~/layouts/guest'
import { registerUser } from '~/lib/authApi'

<<<<<<< Updated upstream
export default function login() {
  const auth = useForm({
=======
interface FormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  whatsapp: string
  gender: string
  dob: string
}

interface Errors {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  whatsapp?: string
  gender?: string
  dob?: string
}

export default function Register() {
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [apiError, setApiError] = useState<string | null>(null)

  const { data, setData, post } = useForm<FormData>({
>>>>>>> Stashed changes
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    whatsapp: '',
    gender: '',
    dob: '',
  })

<<<<<<< Updated upstream
  const registerUser = async () => {
    auth.post('/register', {
      onFinish: () => {
        alert('User registered')
      },
    })
=======
  const validateStep = (currentStep: number): boolean => {
    const newErrors: Errors = {}
    switch (currentStep) {
      case 1:
        if (!data.firstName.trim()) newErrors.firstName = 'First name is required'
        if (!data.lastName.trim()) newErrors.lastName = 'Last name is required'
        break
      case 2:
        if (!data.gender) newErrors.gender = 'Gender is required'
        if (!data.dob) newErrors.dob = 'Date of birth is required'
        break
      case 3:
        if (!data.email.trim()) newErrors.email = 'Email is required'
        if (!data.phone.trim()) newErrors.phone = 'Phone number is required'
        if (!data.whatsapp.trim()) newErrors.whatsapp = 'WhatsApp number is required'
        break
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1)
    }
>>>>>>> Stashed changes
  }

  const handlePrevious = () => {
    setStep(step - 1)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  
    if (validateStep(3)) {
      setIsLoading(true);
      setApiError(null);
  
      try {
        const response = await registerUser(data);
        console.log('Registration successful:', response);
        
        // Redirect to home page
        window.location.href = '/login';
      } catch (error) {
        if (error instanceof Error) {
          console.error('Registration failed:', error.message);
          setApiError(error.message);
        } else {
          console.error('Unexpected error:', error);
          setApiError('An unexpected error occurred');
        }
      } finally {
        setIsLoading(false);
      }
    }
  };
  return (
    <GuestLayout>
      <Head title="Create account" />

<<<<<<< Updated upstream
      <form className="space-y-4 px-8 py-20" onSubmit={registerUser} method="post">
        <div className="flex items-center justify-between">
          <h1 className="text-5xl font-bold">Sign up</h1>

          <Link href="/login">
            Already registered? <span className="text-primary-500">Sign in</span>
          </Link>
        </div>

        {/* firstName */}
        <div className="space-y-3">
          <label htmlFor="firstName">Full name</label>
          <div className="flex">
            <input
              type="text"
              name="firstName"
              id="firstName"
              placeholder="First name"
              value={auth.data.firstName}
              onChange={(e) => auth.setData('firstName', e.target.value)}
              className="w-full py-4 px-5 rounded-lg border border-primary-300 border-r-0 rounded-r-none focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75"
            />
            <input
              type="text"
              name="lastName"
              id="lastName"
              placeholder="Last name"
              value={auth.data.lastName}
              onChange={(e) => auth.setData('lastName', e.target.value)}
              className="w-full py-4 px-5 rounded-lg border border-primary-300 rounded-l-none focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75"
            />
          </div>
        </div>

        {/* email */}
        <div className="space-y-3">
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            name="email"
            id="email"
            value={auth.data.email}
            onChange={(e) => auth.setData('email', e.target.value)}
            className="w-full py-4 px-5 rounded-lg border border-primary-300 focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75"
          />
        </div>

        {/* phone */}
        <div className="space-y-3">
          <label htmlFor="phone">Phone number</label>
          <input
            type="tel"
            name="phone"
            id="phone"
            value={auth.data.phone}
            onChange={(e) => auth.setData('phone', e.target.value)}
            className="w-full py-4 px-5 rounded-lg border border-primary-300 focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75"
          />
        </div>

        <div className="space-y-3">
          <label htmlFor="phone">WhatsApp phone number</label>
          <input
            type="tel"
            name="whatsapp"
            id="whatsapp"
            value={auth.data.whatsapp}
            onChange={(e) => auth.setData('whatsapp', e.target.value)}
            className="w-full py-4 px-5 rounded-lg border border-primary-300 focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75"
          />
        </div>

        <div>
          <button
            className="bg-primary-500 text-white font-bold w-full py-4 px-5 rounded-lg"
            type="submit"
          >
            <span className="text-white">Create account</span>
          </button>
        </div>
=======
      <form className="space-y-6 py-2" onSubmit={handleSubmit} method="post">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-extrabold">Start Your Journey Today</h1>
        </div>

        {apiError && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
            <strong className="font-bold">Error!</strong>
            <span className="block sm:inline"> {apiError}</span>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <div className="flex space-x-4">
              <div className="flex-1">
                <input
                  type="text"
                  name="firstName"
                  id="firstName"
                  placeholder="First name"
                  value={data.firstName}
                  onChange={(e) => setData('firstName', e.target.value)}
                  className={`w-full h-12 py-4 px-5 rounded-lg border border-primary-300 focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75 ${
                    errors.firstName ? 'border-red-500' : ''
                  }`}
                  required
                />
                {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  name="lastName"
                  id="lastName"
                  placeholder="Last name"
                  value={data.lastName}
                  onChange={(e) => setData('lastName', e.target.value)}
                  className={`w-full h-12 py-4 px-5 rounded-lg border border-primary-300 focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75 ${
                    errors.lastName ? 'border-red-500' : ''
                  }`}
                  required
                />
                {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-3">
              <select
                name="gender"
                id="gender"
                value={data.gender}
                onChange={(e) => setData('gender', e.target.value)}
                className={`w-full h-12 py-2 px-5 rounded-lg border border-primary-300 focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75 ${
                  errors.gender ? 'border-red-500' : ''
                }`}
                required
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
            </div>
            <div className="space-y-3">
              <input
                type="date"
                name="dob"
                id="dob"
                value={data.dob}
                onChange={(e) => setData('dob', e.target.value)}
                className={`w-full h-12 py-4 px-5 rounded-lg border border-primary-300 focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75 ${
                  errors.dob ? 'border-red-500' : ''
                }`}
                required
              />
              {errors.dob && <p className="text-red-500 text-sm mt-1">{errors.dob}</p>}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="space-y-3">
              <input
                type="email"
                name="email"
                id="email"
                placeholder="Enter Email"
                value={data.email}
                onChange={(e) => setData('email', e.target.value)}
                className={`w-full h-12 py-4 px-5 rounded-lg border border-primary-300 focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75 ${
                  errors.email ? 'border-red-500' : ''
                }`}
                required
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
            <div className="space-y-3">
              <input
                type="tel"
                name="phone"
                id="phone"
                placeholder="Enter phone number"
                value={data.phone}
                onChange={(e) => setData('phone', e.target.value)}
                className={`w-full h-12 py-4 px-5 rounded-lg border border-primary-300 focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75 ${
                  errors.phone ? 'border-red-500' : ''
                }`}
                required
              />
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
            </div>
            <div className="space-y-3">
              <input
                type="tel"
                name="whatsapp"
                id="whatsapp"
                placeholder="Enter WhatsApp number"
                value={data.whatsapp}
                onChange={(e) => setData('whatsapp', e.target.value)}
                className={`w-full h-12 py-4 px-5 rounded-lg border border-primary-300 focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75 ${
                  errors.whatsapp ? 'border-red-500' : ''
                }`}
                required
              />
              {errors.whatsapp && <p className="text-red-500 text-sm mt-1">{errors.whatsapp}</p>}
            </div>
          </div>
        )}

        <div className="flex justify-between">
          {step > 1 && (
            <button
              type="button"
              onClick={handlePrevious}
              className="bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded-lg"
            >
              Previous
            </button>
          )}
          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="bg-primary-500 text-white font-bold py-2 px-4 rounded-lg"
            >
              Next
            </button>
          ) : (
            <button
              className="bg-primary-500 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Creating account...</span>
                </>
              ) : (
                <span>Create account</span>
              )}
            </button>
          )}
        </div>

        <div className="mt-4">
          <Link href="/login" className="text-primary-500 hover:underline">
            Already registered? Log in
          </Link>
        </div>
>>>>>>> Stashed changes
      </form>
    </GuestLayout>
  )
}
<<<<<<< Updated upstream
=======

>>>>>>> Stashed changes
