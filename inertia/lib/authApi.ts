import api from './tokenUnifier';

interface TokenData {
  value: string;
  expires_at: string;
}

// Register a New User
export const registerUser = async (userData: Record<string, any>) => {
  const response = await api.post('/auth/register', userData);
  console.log('Registration successful:', response.data);
  return response.data;
};

// Send OTP
export const sendOtp = async (email: string) => {
  const response = await api.post('/auth/otp', { email });
  console.log('OTP sent successfully:', response.data);
  return response.data;
};

// Verify OTP and Log In
export const verifyOtp = async (email: string, otp: string) => {
  const response = await api.post('/auth/login', { email, otp });
  const { token, user } = response.data;

  if (token && typeof token === 'object' && 'value' in token) {
    localStorage.setItem('accessToken', token.value);
    localStorage.setItem('tokenExpiresAt', token.expires_at);
    console.log('OTP verified successfully. Token saved:', token);
  } else {
    console.error('Invalid token format received:', token);
    throw new Error('Invalid token format');
  }

  localStorage.setItem('authEmail', email);
  localStorage.setItem('authOTP', otp);
  console.log('Email and OTP saved for authorization:', email);

  return { token, user };
};

// Log Out User
export const logoutUser = () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('tokenExpiresAt');
  localStorage.removeItem('authEmail');
  localStorage.removeItem('authOTP');
  console.log('Logged out successfully.');
};

// Get stored token
export const getStoredToken = (): TokenData | null => {
  const tokenValue = localStorage.getItem('accessToken');
  const expiresAt = localStorage.getItem('tokenExpiresAt');
  
  if (tokenValue && expiresAt) {
    return { value: tokenValue, expires_at: expiresAt };
  }
  return null;
};


// Check if token is expired
export const isTokenExpired = (token: TokenData): boolean => {
  const expiresAt = new Date(token.expires_at).getTime();
  const now = new Date().getTime();
  return now >= expiresAt;
};

// Ensure valid authentication
export const ensureValidAuth = async () => {
  const token = getStoredToken();
  if (token && !isTokenExpired(token)) {
    return token;
  }
  
  const email = localStorage.getItem('authEmail');
  const otp = localStorage.getItem('authOTP');
  if (email && otp) {
    try {
      const { token: newToken } = await verifyOtp(email, otp);
      return newToken;
    } catch (error) {
      console.error('Failed to re-authenticate with email and OTP:', error);
      throw error;
    }
  }
  
  throw new Error('No valid authentication method available');
};

