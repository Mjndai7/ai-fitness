import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import {jwtDecode} from 'jwt-decode';

// Define interface for the decoded JWT
interface DecodedToken {
  exp: number; // Expiration time in seconds
  iat: number; // Issued at time
  [key: string]: any; // Other claims can go here
}

// TokenContextType interface
interface TokenContextType {
  accessToken: string | null;
  isLoading: boolean;
  setAccessToken: (token: string | null) => void;
  refreshAccessToken: () => Promise<void>;
  logout: () => void;
  isTokenValid: boolean;
}

const TokenContext = createContext<TokenContextType>({
  accessToken: null,
  isLoading: true,
  setAccessToken: () => {},
  refreshAccessToken: async () => {},
  logout: () => {},
  isTokenValid: false,
});

// Utility function to check if the token is valid based on expiration
const isTokenValid = (token: string | null): boolean => {
  if (!token) return false;

  try {
    const decoded: DecodedToken = jwtDecode(token);
    const currentTime = Date.now() / 1000; // current time in seconds
    return decoded.exp > currentTime; // Check if token has expired
  } catch (error) {
    console.error('Invalid token:', error);
    return false;
  }
};

export const TokenProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [accessToken, setAccessTokenState] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isValidToken, setIsValidToken] = useState(false);

  const setAccessToken = (newToken: string | null) => {
    setAccessTokenState(newToken);
    if (newToken) {
      localStorage.setItem('accessToken', newToken);
      axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
      setIsValidToken(isTokenValid(newToken));
    } else {
      localStorage.removeItem('accessToken');
      delete axios.defaults.headers.common['Authorization'];
      setIsValidToken(false);
    }
  };

  const refreshAccessToken = async () => {
    try {
      const response = await axios.post('http://127.0.0.1:3333/api/v1/refresh-token');
      const newToken = response.data.accessToken;
      setAccessToken(newToken);
    } catch (error) {
      console.error('Error refreshing access token:', error);
      logout();
    }
  };

  const logout = () => {
    setAccessToken(null);
  };

  useEffect(() => {
    const fetchToken = async () => {
      const storedToken = localStorage.getItem('accessToken');
      if (storedToken && isTokenValid(storedToken)) {
        setAccessToken(storedToken);
        setIsLoading(false);
      } else {
        try {
          const response = await axios.post('http://127.0.0.1:3333/api/v1/login');
          const fetchedToken = response.data.accessToken;
          setAccessToken(fetchedToken);
        } catch (error) {
          console.error('Error fetching access token:', error);
          setAccessToken(null);
        } finally {
          setIsLoading(false);
        }
      }
    };

    fetchToken();
  }, []);

  return (
    <TokenContext.Provider value={{ accessToken, isLoading, setAccessToken, refreshAccessToken, logout, isTokenValid: isValidToken }}>
      {children}
    </TokenContext.Provider>
  );
};

export const useToken = () => useContext(TokenContext);
