import { Head, Link, useForm } from '@inertiajs/react'
import GuestLayout from '~/layouts/guest'

export default function login() {
  const auth = useForm({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    whatsapp: '',
  })

  const registerUser = async () => {
    auth.post('/register', {
      onFinish: () => {
        alert('User registered')
      },
    })
  }

  return (
    <GuestLayout>
      <Head title="Create account" />

      <form className="space-y-4 px-8 py-20" onSubmit={registerUser} method="post">
        <div className="flex items-center justify-between">
          <h1 className="text-5xl font-bold">Sign up</h1>

          <Link href="/login">
            Already registered? <span className="text-primary-500">Sign in</span>
          </Link>
        </div>

        {/* firstName */}
        <div className="space-y-3">
          <label htmlFor="firstName">Full name</label>
          <div className="flex">
            <input
              type="text"
              name="firstName"
              id="firstName"
              placeholder="First name"
              value={auth.data.firstName}
              onChange={(e) => auth.setData('firstName', e.target.value)}
              className="w-full py-4 px-5 rounded-lg border border-primary-300 border-r-0 rounded-r-none focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75"
            />
            <input
              type="text"
              name="lastName"
              id="lastName"
              placeholder="Last name"
              value={auth.data.lastName}
              onChange={(e) => auth.setData('lastName', e.target.value)}
              className="w-full py-4 px-5 rounded-lg border border-primary-300 rounded-l-none focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75"
            />
          </div>
        </div>

        {/* email */}
        <div className="space-y-3">
          <label htmlFor="email">Email address</label>
          <input
            type="email"
            name="email"
            id="email"
            value={auth.data.email}
            onChange={(e) => auth.setData('email', e.target.value)}
            className="w-full py-4 px-5 rounded-lg border border-primary-300 focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75"
          />
        </div>

        {/* phone */}
        <div className="space-y-3">
          <label htmlFor="phone">Phone number</label>
          <input
            type="tel"
            name="phone"
            id="phone"
            value={auth.data.phone}
            onChange={(e) => auth.setData('phone', e.target.value)}
            className="w-full py-4 px-5 rounded-lg border border-primary-300 focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75"
          />
        </div>

        <div className="space-y-3">
          <label htmlFor="phone">WhatsApp phone number</label>
          <input
            type="tel"
            name="whatsapp"
            id="whatsapp"
            value={auth.data.whatsapp}
            onChange={(e) => auth.setData('whatsapp', e.target.value)}
            className="w-full py-4 px-5 rounded-lg border border-primary-300 focus:border-primary-500 focus:ring-primary-500 focus:ring-2 focus:ring-opacity-75"
          />
        </div>

        <div>
          <button
            className="bg-primary-500 text-white font-bold w-full py-4 px-5 rounded-lg"
            type="submit"
          >
            <span className="text-white">Create account</span>
          </button>
        </div>
      </form>
    </GuestLayout>
  )
}
