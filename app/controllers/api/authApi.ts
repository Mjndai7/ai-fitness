import axios from 'axios';

const authApi = axios.create({
  baseURL: 'http://157.230.2.122/api/v1', // Base URL without `api/v1` prefix
  headers: {
    'Content-Type': 'application/json',
  },
});

// Register a new user
export const registerUser = async (userData: any) => {
  try {
    const response = await authApi.post('/auth/register', userData);
    return response.data;
  } catch (error) {
    console.error('Error in registerUser:', error.response?.data || error.message);
    throw error;
  }
};

// Send OTP to user
export const sendOtp = async (email: any) => {
  try {
    const response = await authApi.post('/auth/otp', { email });
    return response.data;
  } catch (error) {
    console.error('Error in sendOtp:', error.response?.data || error.message);
    throw error;
  }
};

// Login user with OTP
export const loginUser = async (loginData: any) => {
  try {
    const response = await authApi.post('/auth/login', loginData);
    return response.data;
  } catch (error) {
    console.error('Error in loginUser:', error.response?.data || error.message);
    throw error;
  }
};
