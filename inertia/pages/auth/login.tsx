import React, { useState, forwardRef } from "react"
import { Head, Link, useForm } from "@inertiajs/react"
import GuestLayout from "~/layouts/guest"
import { Button } from "~/components/ui/button"
import { Loader2 } from "lucide-react"
import { Alert, AlertDescription } from "~/components/ui/alert"
import PhoneInput from "react-phone-number-input"
import "react-phone-number-input/style.css"

const CustomPhoneInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  (props, ref) => (
    <input
      {...props}
      ref={ref}
      className="w-full py-4 px-5 rounded-lg border border-orange-300 focus:ring-orange-500 focus:border-orange-400 focus:ring-2"
    />
  ),
)
CustomPhoneInput.displayName = "CustomPhoneInput"

export default function Login() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const authForm = useForm({
    email: "",
    phoneNumber: "",
  })

  const getOtp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    authForm.post("/login", {
      preserveState: true,
      preserveScroll: true,
      onSuccess: () => {
        // Redirect handled by the controller
      },
      onError: (errors) => {
        if (errors.email) {
          setError(errors.email)
        } else if (errors.phoneNumber) {
          setError(errors.phoneNumber)
        } else {
          setError("Unable to send OTP. Please try again.")
        }
      },
      onFinish: () => setIsLoading(false),
    })
  }

  return (
    <GuestLayout>
      <Head title="Login" />

      <form className="space-y-8 px-3 lg:px-8 py-6 lg:py-10" onSubmit={getOtp}>
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Log in to your dashboard</h1>
        </div>

        <div className="space-y-3">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Enter your email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            autoComplete="email"
            value={authForm.data.email}
            onChange={(e) => authForm.setData("email", e.target.value)}
            placeholder="johndoe@mail.com"
            className="w-full py-4 px-5 rounded-lg border border-orange-300 focus:ring-orange-500 focus:border-orange-400 focus:ring-2"
            required
          />
        </div>

        <div className="space-y-3">
          <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700">
            Enter your phone number
          </label>
          <PhoneInput
            international
            countryCallingCodeEditable={false}
            defaultCountry="US"
            value={authForm.data.phoneNumber}
            onChange={(value) => authForm.setData("phoneNumber", value || "")}
            inputComponent={CustomPhoneInput}
            cl
          />
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div>
          <Button
            type="submit"
            className="w-full py-6 text-lg font-semibold bg-primary-500 text-white rounded-lg hover:bg-primary-500/90"
            disabled={isLoading || !authForm.data.email || !authForm.data.phoneNumber}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending OTP...
              </>
            ) : (
              "Get OTP"
            )}
          </Button>
        </div>
        <div className="text-center">
          <Link href="/register" className="text-sm text-gray-600 hover:text-primary-500">
            Don't have an account? <span className="font-semibold">Sign up</span>
          </Link>
        </div>
      </form>
      <style>{`
        .PhoneInput {
          display: flex;
          align-items: center;
        }
        .PhoneInputCountry {
          margin-right: 0.5rem;
        }
        .PhoneInputCountrySelect {
          padding: 0.5rem;
          border-radius: 0.375rem;
          border: 1px solid #fdba74;
          background-color: white;
        }
        .PhoneInputCountrySelect:focus {
          outline: none;
          border-color: #f97316;
          box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.2);
        }
      `}</style>
    </GuestLayout>
  )
}

