import { useState, useEffect } from 'react';
import { Bell, ArrowLeft, Trash2, Loader } from 'lucide-react';
import apiClient from '../services/apiClient';

interface Notification {
  _id: string;
  title: string;
  message: string;
  type: 'event_match' | 'reminder' | 'cancellation';
  read: boolean;
  createdAt: string;
  event?: {
    _id: string;
    title: string;
    date: string;
  };
}

interface NotificationsProps {
  onBack: () => void;
  isDarkMode: boolean;
}

export function Notifications({ onBack, isDarkMode }: NotificationsProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      setIsLoading(true);
      // This endpoint should be added to backend
      const response = await fetch('/api/notifications', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setNotifications(data);
      }
    } catch (err) {
      setError('Failed to load notifications');
      // Mock notifications for demo
      setNotifications([
        {
          _id: '1',
          title: 'New event matching your interests',
          message: 'Tech Summit 2026 matches your interest in tech',
          type: 'event_match',
          read: false,
          createdAt: new Date().toISOString(),
          event: { _id: '1', title: 'Tech Summit 2026', date: '2026-02-15' }
        },
        {
          _id: '2',
          title: 'Reminder: AI Workshop tomorrow',
          message: 'Your saved event AI Workshop is tomorrow at 10 AM',
          type: 'reminder',
          read: false,
          createdAt: new Date(Date.now() - 3600000).toISOString(),
          event: { _id: '2', title: 'AI Workshop', date: '2026-01-18' }
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n._id !== id));
  };

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n =>
      n._id === id ? { ...n, read: true } : n
    ));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'event_match':
        return '⭐';
      case 'reminder':
        return '🔔';
      case 'cancellation':
        return '❌';
      default:
        return '📢';
    }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`sticky top-0 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b px-4 py-4 flex items-center gap-3`}>
        <button onClick={onBack} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Notifications</h1>
        {notifications.length > 0 && (
          <span className="ml-auto bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-full">
            {notifications.filter(n => !n.read).length}
          </span>
        )}
      </div>

      <div className="max-w-2xl mx-auto p-4">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader className="w-6 h-6 animate-spin text-gray-400" />
          </div>
        ) : error ? (
          <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-red-900/20 text-red-200' : 'bg-red-50 text-red-800'}`}>
            {error}
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell className={`w-12 h-12 mx-auto mb-4 ${isDarkMode ? 'text-gray-600' : 'text-gray-300'}`} />
            <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              No notifications yet
            </p>
            <p className={`text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
              We'll notify you when new events match your interests
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map(notification => (
              <div
                key={notification._id}
                className={`p-4 rounded-lg border transition cursor-pointer ${
                  notification.read
                    ? isDarkMode
                      ? 'bg-gray-800 border-gray-700'
                      : 'bg-white border-gray-200'
                    : isDarkMode
                    ? 'bg-blue-900/20 border-blue-800'
                    : 'bg-blue-50 border-blue-200'
                }`}
                onClick={() => markAsRead(notification._id)}
              >
                <div className="flex gap-3 items-start">
                  <span className="text-2xl">{getNotificationIcon(notification.type)}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {notification.title}
                    </h3>
                    <p className={`text-sm mt-1 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {notification.message}
                    </p>
                    {notification.event && (
                      <p className={`text-xs mt-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Event: {notification.event.title} • {new Date(notification.event.date).toLocaleDateString()}
                      </p>
                    )}
                    <p className={`text-xs mt-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      {new Date(notification.createdAt).toLocaleDateString()} {new Date(notification.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteNotification(notification._id);
                    }}
                    className="text-gray-400 hover:text-red-600 flex-shrink-0"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
