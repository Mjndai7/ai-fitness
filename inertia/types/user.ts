export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  whatsapp: string
  gender: 'male' | 'female'
  dob: string | null
  myBuddyRefer: string
  createdAt: string
  updatedAt: string
}
