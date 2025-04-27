import AllergyForm from '~/components/AllergyForm'
import { Allergy } from '../plans/types'
import { PageProps } from '@inertiajs/inertia/types/types'
import AuthLayout from '~/layouts/auth'

interface Props extends PageProps {
  allergy: Allergy
}

export default function Edit({ allergy }: Props) {
  return (
    <AuthLayout>
      <div className="max-w-2xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Edit Allergy</h1>
        <AllergyForm allergy={allergy} />
      </div>
    </AuthLayout>
  )
}
