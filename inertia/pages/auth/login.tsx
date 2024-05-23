import { Link, useForm } from '@inertiajs/react'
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
      <form className="space-y-8 px-8 py-20" method="post">
        <div className="flex items-center justify-between">
          <h1 className="text-5xl font-bold">Sign in</h1>

          <Link href="/register">
            No account yet? <span className="text-primary-500">Sign up</span>
          </Link>
        </div>

        <div className="space-y-3">
          <label htmlFor="phone">WhatsApp phone number</label>
          <input
            type="tel"
            name="phone"
            id="phone"
            value={authForm.data.phone}
            placeholder='+91 999 999 9999'
            onChange={(e) => authForm.setData('phone', e.target.value)}
            className="w-full py-4 px-5 rounded-lg border border-primary-300 focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75"
          />
        </div>

        <div>
          <button
            className="bg-primary-500 text-white font-bold w-full py-4 px-5 rounded-lg"
            onClick={getOtp}
          >
            <span className="text-white">Get OTP</span>
          </button>
        </div>
      </form>
    </GuestLayout>
  )
}
