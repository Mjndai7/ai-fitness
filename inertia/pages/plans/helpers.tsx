// --- utils/formHelpers.ts ---
import { router, useForm } from '@inertiajs/react'

export const deletePlan = (id: number) => {
  if (confirm('Are you sure you want to delete this plan?')) {
    router.delete(`/plans/${id}`)
  }
}

export const createOrUpdatePlan = (form: any, isEdit: boolean, id?: number) => {
  if (isEdit && id) {
    form.put(`/plans/${id}`)
  } else {
    form.post('/plans')
  }
}
