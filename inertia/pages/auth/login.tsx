import { Head, Link, useForm } from '@inertiajs/react'
import GuestLayout from '~/layouts/guest'

export default function login() {
  const authForm = useForm({
    phone: '',
  })

  const getOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    authForm.post('/login')
  }

  return (
    <GuestLayout>
      <Head title="Login" />

      <form className="space-y-8 px-3 lg:px-8 py-6 lg:py-20" method="post">
        <div className="flex items-center justify-between">
          <h1 className="text-5xl font-bold">Sign in My Buddy</h1>
        </div>

        <div className="space-y-3">
          <label htmlFor="phone">enter your email</label>
          <input
            type="tel"
            name="phone"
            id="phone"
            autoComplete="phone"
            value={authForm.data.phone}
            placeholder="+91 999 999 9999"
            onChange={(e) => authForm.setData('phone', e.target.value)}
            className="w-full py-4 px-5 rounded-lg border border-primary-300 focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75"
          />
        </div>

        <div>
          <button
            className="bg-primary-500 text-white font-bold w-full py-4 px-5 rounded-lg mb-4"
            onClick={getOtp}
          >
            <span className="text-white">Get OTP</span>
          </button>
        </div>
        <Link href="/register">
          Don't have an account? <span className="text-primary-500">Sign up</span>
        </Link>
      </form>
    </GuestLayout>
  )
}
