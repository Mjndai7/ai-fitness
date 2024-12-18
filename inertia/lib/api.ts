import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:3333/api/v1';

// Create Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API Functions

/**
 * Register a new user.
 * @param userData - User registration data.
 * @returns Registered user data.
 */
export const registerUser = async (userData: any) => {
  try {
    const response = await api.post('/auth/register', userData);
    console.log('Registration successful:', response.data);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      console.error('Registration failed:', error.response.data);
      throw new Error(error.response.data.message || 'Registration failed');
    }
    console.error('An unexpected error occurred:', error);
    throw new Error('An unexpected error occurred');
  }
};

/**
 * Send OTP to the user's email.
 * @param email - User's email.
 * @returns OTP sending response.
 */
export const sendOtp = async (email: string) => {
  try {
    const response = await api.post('/auth/otp', { email });
    console.log('OTP sent successfully:', response.data);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      console.error('Failed to send OTP:', error.response.data);
      throw new Error(error.response.data.message || 'Failed to send OTP');
    }
    console.error('An unexpected error occurred:', error);
    throw new Error('An unexpected error occurred');
  }
};

/**
 * Verify OTP using the provided email and OTP.
 * @param email - User's email.
 * @param otp - OTP for verification.
 * @returns Verification success status.
 */
export const verifyOtp = async (email: string, otp: string): Promise<void> => {
  const accessToken = localStorage.getItem('accessToken');
  if (!accessToken) {
    throw new Error('No access token found');
  }

  try {
    const response = await axios.post(
      `${API_BASE_URL}/verify-otp`,
      { email, otp },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    if (response.status !== 200) {
      throw new Error('Failed to verify OTP');
    }
    console.log('OTP verified successfully:', response.data);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      console.error('OTP verification failed:', error.response.data);
      throw new Error(error.response.data.message || 'OTP verification failed');
    }
    console.error('An unexpected error occurred:', error);
    throw new Error('An unexpected error occurred');
  }
};

/**
 * Refresh the access token.
 * @returns New access token or null if refresh fails.
 */
export const refreshAccessToken = async (): Promise<string | null> => {
  try {
    const response = await axios.post(`${API_BASE_URL}/refresh-token`);
    if (response.status === 200 && response.data.accessToken) {
      return response.data.accessToken;
    }
    return null;
  } catch (error) {
    console.error('Error refreshing access token:', error);
    return null;
  }
};

/**
 * Verify if the access token is valid.
 * @param token - The token to verify.
 * @returns True if valid, false otherwise.
 */
export const verifyAccessToken = async (token: string): Promise<boolean> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/verify-token`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.status === 200;
  } catch (error) {
    console.error('Error verifying access token:', error);
    return false;
  }
};

/**
 * Logout the user by clearing the token.
 */
export const logoutUser = () => {
  localStorage.removeItem('accessToken'); // Clear from localStorage
  console.log('Logged out successfully');
};

