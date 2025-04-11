import AuthLayout from '~/layouts/auth'
import GoalForm from './GoalForm'

interface CreateProps {
  errors: Record<string, string>
  formData: Record<string, any>
}

export default function Create({ errors, formData }: CreateProps) {
  return (
    <AuthLayout>
      <div className="px-4 py-6 max-w-xl mx-auto">
        <h1 className="text-3xl lg:text-4xl font-normal mb-4">Achieve your best</h1>
        <GoalForm errors={errors} formData={formData} />
      </div>
    </AuthLayout>
  )
}
