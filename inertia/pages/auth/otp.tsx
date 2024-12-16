import { Head, Link, useForm } from '@inertiajs/react'
import GuestLayout from '~/layouts/guest'
import OtpInput from 'react-otp-input'
import { verifyOtp } from '~/lib/authApi'

export default function otp(props: {
  query: {
    email: string
  }
}) {
  const otpForm = useForm({
    email: props?.query?.email,
    otp: '',
  })

<<<<<<< Updated upstream
  const verifyOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    otpForm.post('/login/verify')
=======
  const validateOtp = (): boolean => {
    if (otpForm.data.otp.length !== 6) {
      setError('Please enter all 6 digits of the OTP')
      return false
    }
    setError(null)
    return true
  }

  const handleVerifyOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    if (validateOtp()) {
      setIsLoading(true)
      try {
        await verifyOtp(otpForm.data.email, otpForm.data.otp)
        // Handle successful verification (e.g., redirect to dashboard)
        window.location.href = '/diet'
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message)
        } else {
          setError('An error occurred. Please try again.')
        }
      } finally {
        setIsLoading(false)
      }
    }
>>>>>>> Stashed changes
  }

  return (
    <GuestLayout>
      <Head title="Verify OTP" />

      <form className="space-y-8 px-4 lg:px-8 py-8 lg:py-20" method="post">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
          <h1 className="text-5xl font-bold">Verify OTP</h1>

          <Link href="/login">
            Didn't receive OTP? <span className="text-primary-500">Resend</span>
          </Link>
        </div>

        {/* otp input */}
        <div className="space-y-3">
          <label htmlFor="otp">Enter the 6 digit code sent to {props?.query?.email}</label>

          <OtpInput
            value={otpForm.data.otp}
            onChange={(e) => otpForm.setData('otp', e)}
            numInputs={6}
            renderSeparator={
              <span className="size-0 lg:size-5 rounded-full bg-primary-500 mx-auto" />
            }
            renderInput={(otpProps) => <input {...otpProps} />}
            containerStyle="w-full inline-flex justify-between items-center"
            inputStyle="size-12 lg:size-16 rounded-lg border-2 border-gray-300 text-center"
            skipDefaultStyles
            placeholder="******"
          />
        </div>

        <div>
          <button
<<<<<<< Updated upstream
            className="bg-primary-500 text-white font-bold w-full py-4 px-5 rounded-lg"
            onClick={verifyOtp}
=======
            className="bg-primary-500 h-12 text-white font-bold w-full py-4 px-5 rounded-lg flex items-center justify-center"
            onClick={handleVerifyOtp}
            disabled={isLoading || otpForm.data.otp.length !== 6}
>>>>>>> Stashed changes
          >
            <span className="text-white">Sign in</span>
          </button>
        </div>
      </form>
    </GuestLayout>
  )
}
<<<<<<< Updated upstream
=======

>>>>>>> Stashed changes
