'use client'

import { useState } from 'react'
import { Head, Link, useForm } from '@inertiajs/react'
import GuestLayout from '~/layouts/guest'
import OtpInput from 'react-otp-input'
import { Button } from '~/components/ui/button'
import { Loader2 } from 'lucide-react'

export default function Otp(props: {
  query: {
    email: string
  }
}) {
  const [isLoading, setIsLoading] = useState(false)

  const otpForm = useForm({
    email: props?.query?.email,
    otp: '',
  })

  const verifyOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    setIsLoading(true)

    otpForm.post('/login/verify', {
      onFinish: () => setIsLoading(false),
    })
  }

  return (
    <GuestLayout>
      <Head title="Verify OTP" />

      <form className=" px-4 lg:px-8 py-8 max-w-md mx-auto" method="post">
        <div className="w-full">
          <h1 className="text-2xl font-semibold">verify credentials</h1>
        </div>

        <div className="space-y-8">
          <label htmlFor="otp" className="w-full lock text-sm font-medium text-muted-foreground">
            Enter the 6 digit code sent to {props?.query?.email}
          </label>

          <OtpInput
            value={otpForm.data.otp}
            onChange={(e) => otpForm.setData('otp', e)}
            numInputs={6}
            renderInput={(otpProps) => <input {...otpProps} />}
            containerStyle=" gap-2 lg:gap-6"
            inputStyle="w-10 h-10 lg:w-12 lg:h-12 text-center rounded-lg text-xl border-2 rounded-md focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none transition-all"
            skipDefaultStyles
            placeholder="******"
          />
        </div>

        <Button
          className="w-full  mt-8 py-4 pl-1 pr-4 rounded text-md font-normal bg-gray-800 text-white  hover:bg-black w-fit hover-text-brand"
          onClick={verifyOtp}
          disabled={isLoading || otpForm.data.otp.length !== 6}
        >
          <div className="rounded">
            <img
              src="/icons/btn.svg?height=5&width=5 pl-1 mr-4"
              alt="Person lifting weights"
              className="object-cover w-12 h-10 opacity-80 rounded"
            />
          </div>
          {isLoading ? (
            <>
              <Loader2 className="mx-2 h-4 w-4 animate-spin" />
              Verifying...
            </>
          ) : (
            <div className="mx-2">Sign in</div>
          )}
        </Button>
        <div className="w-full mt-4">
          <Link
            href="/login"
            className="text-sm text-muted-foreground hover:text-gray-900 transition-colors"
          >
            Didn't receive OTP? <span className="font-semibold hover:text-brand ">Resend</span>
          </Link>
        </div>
      </form>
    </GuestLayout>
  )
}
