import { Home, User, Settings, Bell, Info } from 'lucide-react';

interface NavigationProps {
  currentPage: 'home' | 'profile' | 'settings' | 'notifications' | 'about';
  onNavigate: (page: 'home' | 'profile' | 'settings' | 'notifications' | 'about') => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg">
      <div className="flex justify-around py-2">
        <button
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
            currentPage === 'home'
              ? 'text-green-600 dark:text-green-400'
              : 'text-gray-500 dark:text-gray-400'
          }`}
          title="Home"
        >
          <Home className="w-6 h-6" fill={currentPage === 'home' ? 'currentColor' : 'none'} />
          <span className="text-xs">Home</span>
        </button>

        <button
          onClick={() => onNavigate('profile')}
          className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
            currentPage === 'profile'
              ? 'text-green-600 dark:text-green-400'
              : 'text-gray-500 dark:text-gray-400'
          }`}
          title="Profile"
        >
          <User className="w-6 h-6" fill={currentPage === 'profile' ? 'currentColor' : 'none'} />
          <span className="text-xs">Profile</span>
        </button>

        <button
          onClick={() => onNavigate('notifications')}
          className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
            currentPage === 'notifications'
              ? 'text-green-600 dark:text-green-400'
              : 'text-gray-500 dark:text-gray-400'
          }`}
          title="Notifications"
        >
          <Bell className="w-6 h-6" fill={currentPage === 'notifications' ? 'currentColor' : 'none'} />
          <span className="text-xs">Alerts</span>
        </button>

        <button
          onClick={() => onNavigate('settings')}
          className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
            currentPage === 'settings'
              ? 'text-green-600 dark:text-green-400'
              : 'text-gray-500 dark:text-gray-400'
          }`}
          title="Settings"
        >
          <Settings className="w-6 h-6" fill={currentPage === 'settings' ? 'currentColor' : 'none'} />
          <span className="text-xs">Settings</span>
        </button>

        <button
          onClick={() => onNavigate('about')}
          className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
            currentPage === 'about'
              ? 'text-green-600 dark:text-green-400'
              : 'text-gray-500 dark:text-gray-400'
          }`}
          title="About"
        >
          <Info className="w-6 h-6" fill={currentPage === 'about' ? 'currentColor' : 'none'} />
          <span className="text-xs">About</span>
        </button>
      </div>
    </nav>
  );
}
