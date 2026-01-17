import { useState, useEffect } from 'react';
import { MapPin, Bell, Lock, LogOut, ArrowLeft, Loader, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import apiClient from '../services/apiClient';

interface SettingsProps {
  onBack: () => void;
  isDarkMode: boolean;
}

export function Settings({ onBack, isDarkMode }: SettingsProps) {
  const { user, logout, updateProfile, updatePreferences } = useAuth();
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [maxDistance, setMaxDistance] = useState(user?.preferences?.maxDistance || 50);
  const [notificationFrequency, setNotificationFrequency] = useState(user?.preferences?.notificationFrequency || 'weekly');
  const [emailNotifications, setEmailNotifications] = useState(user?.preferences?.sendEmailNotifications || false);

  const requestGeolocation = async () => {
    setIsLoadingLocation(true);
    setLocationError(null);
    
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser');
      setIsLoadingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          
          // Try to get city name from coordinates using reverse geocoding
          let city = 'Unknown';
          let country = 'Unknown';
          
          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
            );
            const data = await response.json();
            city = data.address?.city || data.address?.town || data.address?.village || 'Unknown';
            country = data.address?.country || 'Unknown';
          } catch (e) {
            console.log('Could not fetch city name from coordinates');
          }

          await updateProfile(user?.name, { latitude, longitude, city, country });
          setSuccessMessage(`Location updated: ${city}, ${country}`);
          setIsLoadingLocation(false);
          
          // Clear message after 3 seconds
          setTimeout(() => setSuccessMessage(null), 3000);
        } catch (error: any) {
          setLocationError('Failed to save location');
          setIsLoadingLocation(false);
        }
      },
      (error) => {
        setLocationError(
          error.code === 1
            ? 'Please enable location permission to use this feature'
            : error.code === 2
            ? 'Location services are unavailable'
            : 'Failed to get your location'
        );
        setIsLoadingLocation(false);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const handleSavePreferences = async () => {
    try {
      const interests = user?.preferences?.interests || [];
      await updatePreferences(interests, maxDistance, notificationFrequency, emailNotifications);
      setSuccessMessage('Preferences saved successfully!');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (error) {
      setLocationError('Failed to save preferences');
    }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`sticky top-0 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b px-4 py-4 flex items-center gap-3`}>
        <button onClick={onBack} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Settings</h1>
      </div>

      <div className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Success Message */}
        {successMessage && (
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 text-green-800 dark:text-green-200">
            {successMessage}
          </div>
        )}

        {/* Location Settings */}
        <div className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
          <div className="flex items-center gap-3 mb-4">
            <MapPin className={`w-6 h-6 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
            <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Location</h2>
          </div>

          {locationError && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 flex items-start gap-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>{locationError}</span>
            </div>
          )}

          <div className="space-y-4">
            {user?.location && (
              <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Current Location</p>
                <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {user.location.city}, {user.location.country}
                </p>
                <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Lat: {user.location.latitude?.toFixed(4)}, Lon: {user.location.longitude?.toFixed(4)}
                </p>
              </div>
            )}

            <button
              onClick={requestGeolocation}
              disabled={isLoadingLocation}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              {isLoadingLocation ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Getting Location...
                </>
              ) : (
                <>
                  <MapPin className="w-5 h-5" />
                  Update Location
                </>
              )}
            </button>

            {/* Distance Preference */}
            <div>
              <label className={`block text-sm font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Search Radius: {maxDistance} km
              </label>
              <input
                type="range"
                min="5"
                max="200"
                step="5"
                value={maxDistance}
                onChange={(e) => setMaxDistance(parseInt(e.target.value))}
                className="w-full accent-green-600"
              />
              <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Discover events within {maxDistance} km of your location
              </p>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
          <div className="flex items-center gap-3 mb-4">
            <Bell className={`w-6 h-6 ${isDarkMode ? 'text-yellow-400' : 'text-yellow-600'}`} />
            <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Notifications</h2>
          </div>

          <div className="space-y-4">
            {/* Email Notifications Toggle */}
            <label className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="w-5 h-5 accent-green-600"
              />
              <span className={`${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Email Notifications</span>
            </label>

            {/* Notification Frequency */}
            <div>
              <label className={`block text-sm font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Notification Frequency
              </label>
              <select
                value={notificationFrequency}
                onChange={(e) => setNotificationFrequency(e.target.value as any)}
                className={`w-full p-3 rounded-lg border ${
                  isDarkMode
                    ? 'bg-gray-700 border-gray-600 text-white'
                    : 'bg-white border-gray-200 text-gray-900'
                }`}
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="never">Never</option>
              </select>
            </div>
          </div>
        </div>

        {/* Privacy Settings */}
        <div className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
          <div className="flex items-center gap-3 mb-4">
            <Lock className={`w-6 h-6 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} />
            <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Privacy</h2>
          </div>

          <div className="space-y-3">
            <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Your location data is encrypted and only used to find events near you. We never share your data with third parties.
            </p>
            <button className={`w-full px-4 py-2 rounded-lg border ${isDarkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-600 hover:bg-gray-100'} transition`}>
              Read Privacy Policy
            </button>
          </div>
        </div>

        {/* Save Preferences Button */}
        <button
          onClick={handleSavePreferences}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
        >
          Save All Preferences
        </button>

        {/* Logout Button */}
        <button
          onClick={() => {
            logout();
            onBack();
          }}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>

        {/* Account Info */}
        <div className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 text-center`}>
          <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Logged in as</p>
          <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{user?.email}</p>
          <p className={`text-xs mt-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
          </p>
        </div>
      </div>
    </div>
  );
}
