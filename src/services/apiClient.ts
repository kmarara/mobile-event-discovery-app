// Use environment variable or default to localhost backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

console.log('API Base URL:', API_BASE_URL);
console.log('Environment variables:', import.meta.env);

interface ApiResponse<T> {
  data?: T;
  message?: string;
  error?: string;
}

class ApiClient {
  private baseUrl: string;
  private token: string | null;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
    this.token = localStorage.getItem('auth_token');
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('auth_token');
  }

  private getHeaders() {
    const headers: HeadersInit = {
      'Content-Type': 'application/json'
    };
    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }
    return headers;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    try {
      const response = await fetch(url, {
        ...options,
        headers: this.getHeaders()
      });

      if (!response.ok) {
        try {
          const error = await response.json();
          throw new Error(error.message || `HTTP ${response.status}: API request failed`);
        } catch (e) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
      }

      return response.json();
    } catch (error: any) {
      // Log the full error for debugging
      console.error('API Request Error:', {
        url,
        endpoint,
        originalError: error.message,
        errorType: error.name
      });
      throw error;
    }
  }

  // Auth endpoints
  async register(name: string, email: string, password: string, location?: any) {
    const response = await this.request<any>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, location })
    });
    if (response.token) {
      this.setToken(response.token);
    }
    return response;
  }

  async login(email: string, password: string) {
    const response = await this.request<any>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    if (response.token) {
      this.setToken(response.token);
    }
    return response;
  }

  async getCurrentUser() {
    return this.request('/auth/me');
  }

  async updateProfile(name?: string, location?: any) {
    return this.request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify({ name, location })
    });
  }

  async updatePreferences(interests: string[], maxDistance: number, notificationFrequency: string, sendEmailNotifications: boolean) {
    return this.request('/auth/preferences', {
      method: 'PUT',
      body: JSON.stringify({ interests, maxDistance, notificationFrequency, sendEmailNotifications })
    });
  }

  // Event endpoints
  async getEvents(filters?: {
    tags?: string[];
    maxDistance?: number;
    latitude?: number;
    longitude?: number;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    const params = new URLSearchParams();
    if (filters) {
      if (filters.tags?.length) params.append('tags', filters.tags.join(','));
      if (filters.maxDistance) params.append('maxDistance', filters.maxDistance.toString());
      if (filters.latitude) params.append('latitude', filters.latitude.toString());
      if (filters.longitude) params.append('longitude', filters.longitude.toString());
      if (filters.search) params.append('search', filters.search);
      if (filters.page) params.append('page', filters.page.toString());
      if (filters.limit) params.append('limit', filters.limit.toString());
    }
    const queryString = params.toString() ? `?${params.toString()}` : '';
    return this.request(`/events${queryString}`);
  }

  async getEventById(id: string) {
    return this.request(`/events/${id}`);
  }

  async getRecommendedEvents(filters?: {
    latitude?: number;
    longitude?: number;
    limit?: number;
  }) {
    const params = new URLSearchParams();
    if (filters) {
      if (filters.latitude) params.append('latitude', filters.latitude.toString());
      if (filters.longitude) params.append('longitude', filters.longitude.toString());
      if (filters.limit) params.append('limit', filters.limit.toString());
    }
    const queryString = params.toString() ? `?${params.toString()}` : '';
    return this.request(`/events/recommended${queryString}`);
  }

  async saveEvent(eventId: string) {
    return this.request(`/events/${eventId}/save`, {
      method: 'POST'
    });
  }

  async unsaveEvent(eventId: string) {
    return this.request(`/events/${eventId}/save`, {
      method: 'DELETE'
    });
  }

  async getSavedEvents(page: number = 1, limit: number = 20) {
    return this.request(`/events/user/saved?page=${page}&limit=${limit}`);
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
export default apiClient;
