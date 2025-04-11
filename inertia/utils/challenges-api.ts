import axios from 'axios';

const API_BASE = '/api/v1/users/challenges';

/**
 * Fetch all challenges.
 * Expected response shape: { challenges: [...] }
 */
export async function getAllChallenges() {
  const response = await axios.get(API_BASE, {
    headers: { 'Accept': 'application/json' }
  });
  // Your controller may need to check XHR requests and return JSON.
  return response.data.challenges;
}

/**
 * Fetch a single challenge.
 * Expected response shape: { challenge: { ... } }
 */
export async function getChallenge(id: number) {
  const response = await axios.get(`${API_BASE}/${id}`, {
    headers: { 'Accept': 'application/json' }
  });
  return response.data.challenge;
}

/**
 * Create a new challenge.
 */
export async function createChallenge(data: {
  name: string;
  details: string;
  preferredExercise: 'cardio' | 'strength training' | 'flexibility' | 'balance';
  bodyPart?: string;
  duration: string;
  scheduledDay: string; // Format: YYYY-MM-DD
  scheduledTime: string; // Format: HH:mm (controller converts to HH:mm:ss)
}) {
  const response = await axios.post(API_BASE, data, {
    headers: { 'Accept': 'application/json' }
  });
  return response.data;
}

/**
 * Update an existing challenge.
 */
export async function updateChallenge(
  id: number,
  data: {
    name: string;
    details: string;
    preferredExercise: 'cardio' | 'strength training' | 'flexibility' | 'balance';
    bodyPart?: string;
    duration: string;
    scheduledDay: string;
    scheduledTime: string;
  }
) {
  const response = await axios.patch(`${API_BASE}/${id}`, data, {
    headers: { 'Accept': 'application/json' }
  });
  return response.data;
}

/**
 * Delete a challenge.
 */
export async function deleteChallenge(id: number) {
  const response = await axios.delete(`${API_BASE}/${id}`, {
    headers: { 'Accept': 'application/json' }
  });
  return response.data;
}
