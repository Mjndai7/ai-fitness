'use client'

import { useState } from 'react'
import { Head, Link, useForm } from '@inertiajs/react'
import GuestLayout from '~/layouts/guest'
import OtpInput from 'react-otp-input'
import { Button } from "~/components/ui/button"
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
      onFinish: () => setIsLoading(false)
    })
  }

  return (
    <GuestLayout>
      <Head title="Verify OTP" />

      <form className="space-y-8 px-4 lg:px-8 py-8 lg:py-20 max-w-md mx-auto" method="post">
        <div className="w-full text-center">
          <h1 className="text-3xl font-bold text-primary">Log in to your dashboard</h1>
        </div>

        <div className="space-y-3">
          <label htmlFor="otp" className="w-full text-center block text-sm font-medium text-muted-foreground">
            Enter the 6 digit code sent to {props?.query?.email}
          </label>

          <OtpInput
            value={otpForm.data.otp}
            onChange={(e) => otpForm.setData('otp', e)}
            numInputs={6}
          
            renderInput={(otpProps) => <input {...otpProps} />}
            containerStyle="flex justify-between items-center gap-2 lg:gap-4"
            inputStyle="w-12 h-12 md:w-10 md:h-10 lg:w-12 lg:h-12 text-center text-xl border-2 rounded-md focus:border-primary-500/80 focus:ring-1 focus:ring-orange-500/80 focus:outline-none transition-all"
            skipDefaultStyles
            placeholder="******"
          />
        </div>

        <Button
          className="w-full py-6 text-lg font-semibold bg-primary-500 text-white rounded-lg hover:bg-primary-500/90"
          onClick={verifyOtp}
          disabled={isLoading || otpForm.data.otp.length !== 6}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Verifying...
            </>
          ) : (
            "Sign in"
          )}
        </Button>
        <div className="w-full text-center">
        <Link 
            href="/login" 
            className="text-sm text-muted-foreground hover:text-primary-500 transition-colors"
          >
            Didn't receive OTP? <span className="font-semibold">Resend</span>
          </Link>
        </div>
      </form>
    </GuestLayout>
  )
}

