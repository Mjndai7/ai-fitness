import { Head, Link, useForm } from '@inertiajs/react'
import GuestLayout from '~/layouts/guest'
import { sendOtp } from '~/lib/authApi'

<<<<<<< Updated upstream
export default function login() {
  const authForm = useForm({
=======
interface FormData {
  email: string
}

export default function Login() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { data, setData } = useForm<FormData>({
>>>>>>> Stashed changes
    email: '',
  })

  const getOtp = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
<<<<<<< Updated upstream

    authForm.post('/login')
=======
    if (validateForm()) {
      setIsLoading(true)
      try {
        await sendOtp(data.email)
        // Redirect to OTP verification page
        window.location.href = `/login/otp?email=${encodeURIComponent(data.email)}`
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message)
        } else {
          setError('Failed to send OTP. Please try again.')
        }
      } finally {
        setIsLoading(false)
      }
    }
>>>>>>> Stashed changes
  }

  return (
    <GuestLayout>
      <Head title="Login" />

      <form className=" space-y-8 px-3 lg:px-8 py-6 lg:py-10"  method="post">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-bold">Sign in My Buddy</h1>
        </div>

        <div className="space-y-3">
          <label htmlFor="email">enter your email</label>
          <input
            type="email"
            name="email"
            id="email"
            autoComplete="email"
            value={authForm.data.email}
            placeholder="johndoe@mail.com"
            onChange={(e) => authForm.setData('email', e.target.value)}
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
<<<<<<< Updated upstream
=======

>>>>>>> Stashed changes
