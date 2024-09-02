import { Head, Link, useForm } from '@inertiajs/react'
import GuestLayout from '~/layouts/guest'
import OtpInput from 'react-otp-input'

export default function otp(props: {
  query: {
    phone: string
  }
}) {
  const otpForm = useForm({
    phone: props?.query?.phone,
    otp: '',
  })

  const verifyOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    otpForm.post('/login/verify')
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
          <label htmlFor="otp">Enter the 6 digit code sent to {props?.query?.phone}</label>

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
            className="bg-primary-500 text-white font-bold w-full py-4 px-5 rounded-lg"
            onClick={verifyOtp}
          >
            <span className="text-white">Sign in</span>
          </button>
        </div>
      </form>
    </GuestLayout>
  )
}
