export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const config = {
  api: {
    baseUrl: API_BASE_URL,
    timeout: 30000
  },
  location: {
    defaultRadius: 50, // km
    enableGeolocation: true
  },
  cache: {
    enabled: true,
    duration: 5 * 60 * 1000 // 5 minutes
  },
  notifications: {
    enabled: true,
    sound: true,
    desktop: true
  }
};

export default config;
