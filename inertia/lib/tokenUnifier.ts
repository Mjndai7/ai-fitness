import axios, { AxiosError, InternalAxiosRequestConfig, AxiosRequestHeaders } from 'axios';

const api = axios.create({
  baseURL: '/api/v1',
  withCredentials: true, // Include credentials (cookies) with every request
});

// Function to get authentication data
const getAuthData = () => {
  const token = localStorage.getItem('accessToken');
  const email = localStorage.getItem('authEmail');
  const otp = localStorage.getItem('authOTP');
  return { token, email, otp };
};

// Request interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const { token, email, otp } = getAuthData();

    // Ensure headers is properly typed
    if (!config.headers) {
      config.headers = {} as AxiosRequestHeaders;  // Type headers explicitly
    }

    // Set the authorization headers or email and OTP
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    } else if (email && otp) {
      config.headers['X-Email'] = email;
      config.headers['X-OTP'] = otp;
    }

    return config;
  },
  (error: AxiosError) => {
    console.error('Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response && error.response.status === 401) {
      // Redirect to login page on unauthorized access
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Function to get current auth status
export const getAuthStatus = () => {
  const { token, email, otp } = getAuthData();
  if (token) {
    return { isAuthenticated: true, method: 'token' };
  } else if (email && otp) {
    return { isAuthenticated: true, method: 'emailOtp' };
  }
  return { isAuthenticated: false, method: null };
};

export default api;
