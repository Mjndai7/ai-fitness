import { useState } from 'react'
import { Head, Link } from '@inertiajs/react'
import { useForm } from '@inertiajs/react'
import GuestLayout from '~/layouts/guest'
import OtpInput from 'react-otp-input'

interface OtpProps {
  query: {
    email: string
  }
}

export default function Otp({ query }: OtpProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const otpForm = useForm({
    email: query?.email || '',
    otp: '',
  })

  const validateOtp = (): boolean => {
    if (otpForm.data.otp.length !== 6) {
      setError('Please enter all 6 digits of the OTP')
      return false
    }
    setError(null)
    return true
  }

  const verifyOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    if (validateOtp()) {
      setIsLoading(true)
      otpForm.post('/login/verify', {
        onSuccess: () => {
          // Handle successful verification
          setIsLoading(false)
        },
        onError: (errors) => {
          setIsLoading(false)
          if (errors.otp) {
            setError('Invalid OTP. Please try again.')
          } else {
            setError('An error occurred. Please try again.')
          }
        },
      })
    }
  }

  return (
    <GuestLayout>
      <Head title="Verify OTP" />

      <form className="space-y-8 px-4 lg:px-4 py-8 lg:py-5" method="post">
        <div className="w-full text-center flex flex-col lg:flex-row gap-3 lg:items-center justify-center">
          <h1 className="text-4xl font-extrabold">Verify OTP</h1>
        </div>

        <div className="space-y-3 text-center w-full">
          <label htmlFor="otp" className="block text-sm font-medium text-gray-700">
            Enter the 6 digit code sent to your email,<br />
            <span className="font-bold">{query?.email}</span>
          </label>

          <OtpInput
            value={otpForm.data.otp}
            onChange={(otp: string) => otpForm.setData('otp', otp)}
            numInputs={6}
            renderInput={(props) => <input {...props} />}
            containerStyle="w-full inline-flex justify-between items-center"
            inputStyle={`size-10 lg:size-12 rounded-lg border-2 ${
              error ? 'border-red-500' : 'border-gray-300'
            } text-center`}
            skipDefaultStyles
            placeholder="******"
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>

        <div>
          <button
            className="bg-primary-500 h-12 text-white font-bold w-full py-4 px-5 rounded-lg flex items-center justify-center"
            onClick={verifyOtp}
            disabled={isLoading || otpForm.data.otp.length !== 6}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Verifying...</span>
              </>
            ) : (
              <span className="text-white">Sign in</span>
            )}
          </button>
        </div>
        <div className="mt-6">
          <Link href="/login" className="text-sm">
            Didn't receive OTP? <span className="text-primary-500">Resend</span>
          </Link>
        </div>
      </form>
    </GuestLayout>
  )
}