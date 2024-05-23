interface PaginatedData<T> {
  data: T[]
  total: number
  perPage: number
  currentPage: number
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