import { toast } from "~/components/ui/use-toast"

const API_BASE_URL = 'http://127.0.0.1:3333/api/v1'
const AUTH_BASE_URL = 'http://127.0.0.1:8000/auth/api/login/' 

interface ApiResponse<T> {
  data: T
  error?: string
}

interface LoginResponse {
  token: string
  user: any // You might want to define a proper User type
}

async function login(email: string, otp: string): Promise<LoginResponse> {
  const response = await fetch(`${AUTH_BASE_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, otp }),
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.message || 'Login failed')
  }

  return await response.json()
}

async function fetchAuthToken(): Promise<string | null> {
  // Check if we have a token in sessionStorage
  let token = sessionStorage.getItem('authToken')

  if (!token) {
    // If no token, we need to login
    // In a real app, you'd probably redirect to a login page here
    // For this example, we'll just throw an error
    throw new Error('No auth token found. Please log in.')
  }

  return token
}

async function fetchWithAuth<T>(url: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  let token: string | null
  try {
    token = await fetchAuthToken()
  } catch (error) {
    console.error('Error fetching auth token:', error)
    toast({
      title: "Authentication Error",
      description: "Failed to retrieve authentication token. Please log in again.",
      variant: "destructive",
    })
    throw error
  }

  if (!token) {
    throw new Error('No authentication token found')
  }

  const headers = new Headers(options.headers)
  headers.set('Authorization', `Bearer ${token}`)

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    })

    if (!response.ok) {
      const errorData = await response.json()
      if (response.status === 401) {
        // Clear the invalid token
        sessionStorage.removeItem('authToken')
        toast({
          title: "Authentication Error",
          description: "Your session has expired. Please log in again.",
          variant: "destructive",
        })
        // Redirect to login page or show login modal
        // window.location.href = '/login'
      } else {
        toast({
          title: "Error",
          description: errorData.message || "An error occurred",
          variant: "destructive",
        })
      }
      throw new Error(errorData.message || 'API request failed')
    }

    return await response.json()
  } catch (error) {
    console.error('API request failed:', error)
    toast({
      title: "Error",
      description: "An unexpected error occurred. Please try again later.",
      variant: "destructive",
    })
    throw error
  }
}

// Export the login function
export { login }

export async function fetchGoals<T>(): Promise<ApiResponse<T>> {
  return fetchWithAuth<T>(`${API_BASE_URL}/goals`)
}

export async function fetchUserGoals<T>(userId: number): Promise<ApiResponse<T>> {
  return fetchWithAuth<T>(`${API_BASE_URL}/users/${userId}/goals`)
}

export async function fetchChallenges<T>(): Promise<ApiResponse<T>> {
  return fetchWithAuth<T>(`${API_BASE_URL}/challenges`)
}

export async function fetchUserChallenges<T>(userId: number): Promise<ApiResponse<T>> {
  return fetchWithAuth<T>(`${API_BASE_URL}/users/${userId}/challenges`)
}

export async function createGoal<T>(goalData: any): Promise<ApiResponse<T>> {
  return fetchWithAuth<T>(`${API_BASE_URL}/goals`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(goalData),
  })
}

export async function updateGoal<T>(goalId: number, goalData: any): Promise<ApiResponse<T>> {
  return fetchWithAuth<T>(`${API_BASE_URL}/goals/${goalId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(goalData),
  })
}

export async function deleteGoal<T>(goalId: number): Promise<ApiResponse<T>> {
  return fetchWithAuth<T>(`${API_BASE_URL}/goals/${goalId}`, {
    method: 'DELETE',
  })
}

export async function createChallenge<T>(challengeData: any): Promise<ApiResponse<T>> {
  return fetchWithAuth<T>(`${API_BASE_URL}/challenges`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(challengeData),
  })
}

export async function updateChallenge<T>(challengeId: number, challengeData: any): Promise<ApiResponse<T>> {
  return fetchWithAuth<T>(`${API_BASE_URL}/challenges/${challengeId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(challengeData),
  })
}

export async function deleteChallenge<T>(challengeId: number): Promise<ApiResponse<T>> {
  return fetchWithAuth<T>(`${API_BASE_URL}/challenges/${challengeId}`, {
    method: 'DELETE',
  })
}

export function correlateGoalsAndUserGoals<T, U>(goals: T[], userGoals: U[]): (T & { isUserGoal: boolean })[] {
  return goals.map(goal => ({
    ...goal,
    isUserGoal: userGoals.some((userGoal: any) => userGoal.id === (goal as any).id),
  }))
}

export function correlateChallengesAndUserChallenges<T, U>(challenges: T[], userChallenges: U[]): (T & { isUserChallenge: boolean })[] {
  return challenges.map(challenge => ({
    ...challenge,
    isUserChallenge: userChallenges.some((userChallenge: any) => userChallenge.id === (challenge as any).id),
  }))
}

