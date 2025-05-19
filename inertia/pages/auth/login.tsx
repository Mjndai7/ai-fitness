import React, { useState, forwardRef } from 'react'
import { Head, Link, useForm } from '@inertiajs/react'
import GuestLayout from '~/layouts/guest'
import { Button } from '~/components/ui/button'
import { Loader2 } from 'lucide-react'
import { Alert, AlertDescription } from '~/components/ui/alert'
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'

// Custom input styled to match the email input
const CustomPhoneInput = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  (props, ref) => (
    <input {...props} ref={ref} className="w-full py-2.5 px-5 rounded-sm border border-gray-300" />
  )
)
CustomPhoneInput.displayName = 'CustomPhoneInput'

export default function Login() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const authForm = useForm({
    email: '',
    phoneNumber: '',
  })

  const getOtp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    authForm.post('/login', {
      preserveState: true,
      preserveScroll: true,
      onSuccess: () => {},
      onError: (errors) => {
        if (errors.email) {
          setError(errors.email)
        } else if (errors.phoneNumber) {
          setError(errors.phoneNumber)
        } else {
          setError('Unable to send OTP. Please try again.')
        }
      },
      onFinish: () => setIsLoading(false),
    })
  }

  return (
    <GuestLayout>
      <Head title="Login" />

      <form className="space-y-8 lg:px-8 lg:py-10" onSubmit={getOtp}>
        <div className="grid items-center justify-between">
          <h1 className="text-2xl lg:text-2xl font-semibold">Sign in</h1>
          <p className="text-sm lg:text-md text-gray-500 font-normal mt-2">
            Welcome back! Please enter your email and phone number to receive an OTP.
          </p>
        </div>

        {/* Email Input */}
        <div className="space-y-3">
          <label htmlFor="email" className="block text-xs font-semibold text-gray-600">
            EMAIL
          </label>
          <input
            type="email"
            name="email"
            id="email"
            autoComplete="email"
            value={authForm.data.email}
            onChange={(e) => authForm.setData('email', e.target.value)}
            placeholder="johndoe@mail.com"
            className="w-full py-2.5 px-5 rounded-sm  bg-gray-100"
            required
          />
        </div>

        {/* Phone Input 
        <div className="space-y-3">
          <label htmlFor="phoneNumber" className="block text-xs font-semibold text-gray-600">
            PHONE NUMBER
          </label>
          <PhoneInput
            international
            countryCallingCodeEditable={false}
            defaultCountry="US"
            value={authForm.data.phoneNumber}
            onChange={(value) => authForm.setData('phoneNumber', value || '')}
            inputComponent={CustomPhoneInput}
          />
        </div>*/}

        {/* Error Alert 
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}*/}

        {/* Submit Button */}
        <div className="mt-8">
          <Button
            type="submit"
            className="w-full py-4 pl-1 pr-4 rounded text-md font-normal bg-gray-800 text-white  hover:bg-black w-fit hover-text-brand"
            disabled={isLoading || !authForm.data.email}
          >
            <div className="rounded">
              <img
                src="/icons/btn.svg?height=5&width=5 pl-1 mr-4"
                alt="Person lifting weights"
                className="object-cover w-10 h-8 opacity-80 rounded"
              />
            </div>
            {isLoading ? (
              <>
                <Loader2 className="mx-2 text-md h-4 w-4 animate-spin" />
                Sending OTP...
              </>
            ) : (
              <div className="ml-2 text-md hover:text-brand">Get OTP</div>
            )}
          </Button>
        </div>

        {/* Link to Register */}
        <div className="text-center">
          <Link href="/register" className="text-sm text-gray-600 hover:text-brand hover-underline">
            Don't have an account? <span className="font-semibold">Sign up</span>
          </Link>
        </div>
      </form>

      {/* Optional: Match Country Selector to Input Style */}
      <style>{`
        .PhoneInput {
          display: flex;
          width: 100%;
        }
        .PhoneInputCountry {
          margin-right: 0.5rem;
        }
        .PhoneInputCountrySelect {
          height: 42px;
          padding: 0.625rem 1rem;
          border-radius: 0.125rem;
          border: 1px solid #d1d5db;
          background-color: white;
          font-size: 1rem;
        }
        .PhoneInputCountrySelect:focus {
          outline: none;
          border-color: #fb923c;
          box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.4);
        }
      `}</style>
    </GuestLayout>
  )
}
