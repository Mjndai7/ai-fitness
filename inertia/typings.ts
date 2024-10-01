interface PaginatedData<T> {
  data: T[]
  meta: { total: number; perPage: number; currentPage: number }
}

interface Alergy {
  id: number
  name: string
}

interface User {
  id: number
  name: string
  email: string
}

interface Profile {
  id: number
  name: string
  email: string
}

interface Activity {
  date: ReactNode;
  height: ReactNode;
  weight: ReactNode;
  id: number
  userId: number
  category: string
  details: string
  meta: Record<string, any>
  createdAt: string
  updatedAt: string
}
