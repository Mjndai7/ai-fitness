import AllergyForm from '~/components/AllergyForm'
import AuthLayout from '~/layouts/auth'

export default function Create() {
  return (
    <AuthLayout>
      <div className="max-w-2xl mx-auto p-4">
        <h1 className="text-2xl font-semibold mb-4">Add Allergy</h1>
        <AllergyForm />
      </div>
    </AuthLayout>
  )
}
