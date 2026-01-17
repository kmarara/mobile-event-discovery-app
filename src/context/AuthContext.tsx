import React, { createContext, useContext, useState, useEffect } from 'react';
import apiClient from '../services/apiClient';

interface User {
  _id: string;
  name: string;
  email: string;
  location?: {
    latitude: number;
    longitude: number;
    city?: string;
    country?: string;
  };
  preferences: {
    interests: string[];
    maxDistance: number;
    notificationFrequency: 'daily' | 'weekly' | 'never';
    sendEmailNotifications: boolean;
  };
  savedEvents: string[];
  isEmailVerified: boolean;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  register: (name: string, email: string, password: string, location?: any) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (name?: string, location?: any) => Promise<void>;
  updatePreferences: (interests: string[], maxDistance: number, notificationFrequency: string, sendEmailNotifications: boolean) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check if user is logged in on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('auth_token');
      if (token) {
        try {
          apiClient.setToken(token);
          const userData = await apiClient.getCurrentUser();
          setUser(userData);
        } catch (err) {
          console.error('Auth check failed:', err);
          localStorage.removeItem('auth_token');
          apiClient.clearToken();
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const register = async (name: string, email: string, password: string, location?: any) => {
    try {
      setError(null);
      const response = await apiClient.register(name, email, password, location);
      setUser(response.user);
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const login = async (email: string, password: string) => {
    try {
      setError(null);
      const response = await apiClient.login(email, password);
      setUser(response.user);
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const logout = () => {
    apiClient.clearToken();
    setUser(null);
    localStorage.removeItem('auth_token');
  };

  const updateProfile = async (name?: string, location?: any) => {
    try {
      setError(null);
      const response = await apiClient.updateProfile(name, location);
      setUser(response.user);
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const updatePreferences = async (interests: string[], maxDistance: number, notificationFrequency: string, sendEmailNotifications: boolean) => {
    try {
      setError(null);
      const response = await apiClient.updatePreferences(interests, maxDistance, notificationFrequency, sendEmailNotifications);
      setUser(response.user);
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        error,
        register,
        login,
        logout,
        updateProfile,
        updatePreferences
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
