import AuthLayout from '~/layouts/auth'

export default function NotFound() {
  return (
    <AuthLayout>
      <div className="flex flex-col justify-center my-8">
        <h1 className="text-4xl font-bold">Page not found</h1>

        <span className="text-lg">This page does not exist.</span>
      </div>
    </AuthLayout>
  )
}
