import { PageProps as InertiaPageProps } from '@inertiajs/inertia'

export interface PageProps<T = any> extends InertiaPageProps {
  analytics?: T
  errors?: { message?: string; detail?: string }
}
