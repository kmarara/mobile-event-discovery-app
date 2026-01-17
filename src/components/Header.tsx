import { Bell, Moon, Sun, Settings, Info } from 'lucide-react';

interface HeaderProps {
  notifications: number;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenSettings?: () => void;
  onOpenNotifications?: () => void;
  onOpenAbout?: () => void;
}

export function Header({ 
  notifications, 
  isDarkMode, 
  onToggleDarkMode,
  onOpenSettings,
  onOpenNotifications,
  onOpenAbout
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-green-600 via-yellow-500 to-red-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-xl">🇿🇼</span>
          </div>
          <h1 className="text-xl bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent">
            EventHub
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleDarkMode}
            className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            title="Toggle dark mode"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-yellow-500" />
            ) : (
              <Moon className="w-5 h-5 text-gray-700" />
            )}
          </button>

          <button 
            onClick={onOpenNotifications}
            className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            title="View notifications"
          >
            <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            {notifications > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {notifications}
              </span>
            )}
          </button>

          <button 
            onClick={onOpenSettings}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            title="Settings"
          >
            <Settings className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>

          <button 
            onClick={onOpenAbout}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            title="About"
          >
            <Info className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>
        </div>
      </div>
    </header>
  );
}
