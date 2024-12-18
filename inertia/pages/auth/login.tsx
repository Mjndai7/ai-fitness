import { useState } from 'react'
import { Head, Link } from '@inertiajs/react'
import { useForm } from '@inertiajs/react'
import GuestLayout from '~/layouts/guest'
import { sendOtp } from '~/lib/api'

interface FormData {
  email: string
}

export default function Login() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { data, setData } = useForm<FormData>({
    email: '',
  })

  const validateForm = (): boolean => {
    if (!data.email.trim()) {
      setError('Please enter Email')
      return false
    }
    if (!/\S+@\S+\.\S+/.test(data.email)) {
      setError('Please enter a valid email address')
      return false
    }
    setError(null)
    return true
  }

  const getOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    if (validateForm()) {
      setIsLoading(true)
      try {
        await sendOtp(data.email)
        // Redirect to OTP verification page
        window.location.href = `/login/otp?email=${encodeURIComponent(data.email)}`
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message)
        } else {
          setError('Failed to send OTP. Please try again.')
        }
      } finally {
        setIsLoading(false)
      }
    }
  }

  return (
    <GuestLayout>
      <Head title="Login" />

      <form className="space-y-8 lg:px-4 py-6 lg:py-10" method="post">
        <div className="flex w-full text-center">
          <h1 className="text-2xl font-bold ">Log in to your dashboard</h1>
        </div>

        <div className="space-y-3">
          <label htmlFor="email" className="block text-sm font-light text-gray-700">
            Enter your email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            autoComplete="email"
            value={data.email}
            placeholder="johndoe@mail.com"
            onChange={(e) => setData('email', e.target.value)}
            className={`w-full py-4 px-4 h-12 rounded-lg border ${
              error ? 'border-red-500' : 'border-primary-300'
            } focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75`}
            required
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>

        <div>
          <button
            className="bg-[#ff8e2b] text-white font-bold w-full h-12 py-4 px-5 rounded-lg mb-4 flex items-center justify-center"
            onClick={getOtp}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Sending OTP...</span>
              </>
            ) : (
              <span className="text-white">Get OTP</span>
            )}
          </button>
        </div>
        <Link href="/register">
          Don't have an account? <span className="text-primary-500">Sign up</span>
        </Link>
      </form>
    </GuestLayout>
  )
}

