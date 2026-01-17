import { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import { Home } from './components/Home';
import { Profile } from './components/Profile';
import { Onboarding } from './components/Onboarding';
import { LoginScreen } from './components/LoginScreen';
import { RegisterScreen } from './components/RegisterScreen';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { Settings } from './components/Settings';
import { Notifications } from './components/Notifications';
import { About } from './components/About';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'profile' | 'settings' | 'notifications' | 'about'>('home');
  const [authScreen, setAuthScreen] = useState<'login' | 'register' | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(3);
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    const darkMode = localStorage.getItem('darkMode');
    if (darkMode === 'true') {
      setIsDarkMode(true);
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem('darkMode', String(newMode));
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-500 via-yellow-400 to-red-500 flex items-center justify-center">
        <div className="bg-white rounded-full p-4">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-green-600 rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  // Show auth screens
  if (!isAuthenticated) {
    if (authScreen === 'register') {
      return <RegisterScreen onSwitchToLogin={() => setAuthScreen('login')} />;
    }
    return <LoginScreen onSwitchToRegister={() => setAuthScreen('register')} />;
  }

  // Show onboarding if user hasn't set preferences yet
  if (!user?.preferences?.interests || user.preferences.interests.length === 0) {
    return (
      <Onboarding
        onComplete={async (interests) => {
          // Preferences will be updated via the auth context
        }}
      />
    );
  }

  // Main app
  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        {currentPage !== 'settings' && currentPage !== 'notifications' && currentPage !== 'about' && (
          <Header
            notifications={notifications}
            isDarkMode={isDarkMode}
            onToggleDarkMode={toggleDarkMode}
            onOpenSettings={() => setCurrentPage('settings')}
            onOpenNotifications={() => setCurrentPage('notifications')}
            onOpenAbout={() => setCurrentPage('about')}
          />
        )}
        
        <main className={currentPage === 'profile' ? 'pb-20' : ''}>
          {currentPage === 'home' && (
            <Home
              interests={user?.preferences?.interests || []}
              savedEvents={user?.savedEvents || []}
              isDarkMode={isDarkMode}
            />
          )}
          {currentPage === 'profile' && (
            <Profile
              interests={user?.preferences?.interests || []}
              savedEvents={user?.savedEvents || []}
            />
          )}
          {currentPage === 'settings' && (
            <Settings onBack={() => setCurrentPage('home')} isDarkMode={isDarkMode} />
          )}
          {currentPage === 'notifications' && (
            <Notifications onBack={() => setCurrentPage('home')} isDarkMode={isDarkMode} />
          )}
          {currentPage === 'about' && (
            <About onBack={() => setCurrentPage('home')} isDarkMode={isDarkMode} />
          )}
        </main>

        {(currentPage === 'home' || currentPage === 'profile') && (
          <Navigation
            currentPage={currentPage}
            onNavigate={setCurrentPage}
          />
        )}
      </div>
    </div>
  );
}
