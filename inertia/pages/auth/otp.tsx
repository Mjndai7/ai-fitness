import { useState, useEffect } from 'react'
import { Head, router } from '@inertiajs/react'
import { useForm } from '@inertiajs/react'
import GuestLayout from '~/layouts/guest'
import { verifyOtp } from '~/lib/api'
import { useToken } from '~/lib/TokenContext'

interface OtpProps {
  query: {
    email: string
  }
}

export default function Otp({ query }: OtpProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { accessToken, refreshAccessToken } = useToken()

  const otpForm = useForm({
    email: query?.email || '',
    otp: '',
  })

  // Redirect to login if no access token
  useEffect(() => {
    const checkAccessToken = async () => {
      if (!accessToken) {
        console.warn('No access token found. Redirecting to login...')
        await refreshAccessToken()
        if (!accessToken) {
          router.visit('/login')
        }
      }
    }
    checkAccessToken()
  }, [accessToken, refreshAccessToken])

  const validateOtp = (): boolean => {
    if (otpForm.data.otp.length !== 6) {
      setError('Please enter all 6 digits of the OTP')
      return false
    }
    setError(null)
    return true
  }

  const handleVerifyOtp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (validateOtp()) {
      setIsLoading(true)
      setError(null)

      try {
        await verifyOtp(otpForm.data.email, otpForm.data.otp)
        console.log('OTP verified successfully')
        router.visit('/')
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message)
          if (err.message === 'No access token found') {
            console.error('Access token not found. Attempting to refresh...')
            await refreshAccessToken()
            if (!accessToken) {
              router.visit('/login')
            }
          }
        } else {
          setError('An unexpected error occurred. Please try again.')
        }
      } finally {
        setIsLoading(false)
      }
    }
  }

  return (
    <GuestLayout>
      <Head title="Verify OTP" />

      <form onSubmit={handleVerifyOtp} className="space-y-8 px-4 lg:px-4 py-8 lg:py-5">
        {error && <div className="text-red-500 text-sm">{error}</div>}
        
        <div className="flex justify-between space-x-2">
          {Array(6).fill(null).map((_, index) => (
            <div key={index} className="relative">
              <input
                type="text"
                maxLength={1}
                value={otpForm.data.otp[index] || ''}
                onChange={(e) => {
                  const otp = e.target.value;
                  const otpArray = otpForm.data.otp.split('');
                  otpArray[index] = otp;
                  otpForm.setData('otp', otpArray.join(''));
                }}
                className="w-12 h-12 text-center text-xl border-2 rounded-md"
              />
              {index < 5 && <span className="absolute top-1/2 -translate-y-1/2 mx-1">-</span>}
            </div>
          ))}
        </div>

        <button 
          type="submit" 
          disabled={isLoading} 
          className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        >
          {isLoading ? 'Verifying...' : 'Verify OTP'}
        </button>
      </form>
    </GuestLayout>
  )
}
