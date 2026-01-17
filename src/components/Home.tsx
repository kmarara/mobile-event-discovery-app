import { useState, useEffect } from 'react';
import { Search, MapPin, Sparkles, Loader } from 'lucide-react';
import { EventCard } from './EventCard';
import apiClient from '../services/apiClient';
import { useAuth } from '../context/AuthContext';

interface HomeProps {
  interests: string[];
  savedEvents: string[];
  isDarkMode: boolean;
}

interface Event {
  _id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  distance?: number;
  tags: string[];
  attendees: number;
  imageUrl?: string;
}

export function Home({ interests, savedEvents, isDarkMode }: HomeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNearbyOnly, setShowNearbyOnly] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [events, setEvents] = useState<Event[]>([]);
  const [recommendedEvents, setRecommendedEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const allInterests = ['all', 'tech', 'ai', 'startup', 'fashion', 'design', 'business', 'ted', 'hackathon', 'networking', 'innovation'];

  // Fetch events on component mount or when filters change
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const filters: any = {};
        if (selectedFilter !== 'all') {
          filters.tags = selectedFilter;
        }
        if (searchQuery) {
          filters.search = searchQuery;
        }
        if (showNearbyOnly && user?.location) {
          filters.latitude = user.location.latitude;
          filters.longitude = user.location.longitude;
          filters.maxDistance = user.preferences?.maxDistance || 50;
        }

        const response = await apiClient.getEvents(filters);
        setEvents(response.events || []);
      } catch (err: any) {
        setError(err.message);
        console.error('Failed to fetch events:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, [searchQuery, selectedFilter, showNearbyOnly, user]);

  // Fetch recommended events
  useEffect(() => {
    const fetchRecommended = async () => {
      try {
        const response = await apiClient.getRecommendedEvents({
          latitude: user?.location?.latitude,
          longitude: user?.location?.longitude,
          limit: 3
        });
        setRecommendedEvents(response || []);
      } catch (err) {
        console.error('Failed to fetch recommendations:', err);
      }
    };

    if (user?.preferences?.interests?.length > 0) {
      fetchRecommended();
    }
  }, [user]);

  const handleToggleSave = async (eventId: string) => {
    try {
      if (savedEvents.includes(eventId)) {
        await apiClient.unsaveEvent(eventId);
      } else {
        await apiClient.saveEvent(eventId);
      }
      // The UI will update via the parent context
    } catch (err) {
      console.error('Failed to save/unsave event:', err);
    }
  };

  // Filter events based on search and category
  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || event.tags.includes(selectedFilter);
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="px-4 py-4 max-w-2xl mx-auto">
      {/* Search Bar */}
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <button
          onClick={() => setShowNearbyOnly(!showNearbyOnly)}
          className={`flex items-center gap-1 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
            showNearbyOnly
              ? 'bg-green-600 text-white'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
          }`}
        >
          <MapPin className="w-4 h-4" />
          Nearby
        </button>

        {allInterests.map(interest => (
          <button
            key={interest}
            onClick={() => setSelectedFilter(interest)}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
              selectedFilter === interest
                ? 'bg-gradient-to-r from-green-600 to-yellow-500 text-white'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
            }`}
          >
            {interest.charAt(0).toUpperCase() + interest.slice(1)}
          </button>
        ))}
      </div>

      {/* AI Recommendations */}
      {recommendedEvents.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-purple-500" />
            <h2 className="text-lg text-gray-900 dark:text-gray-100">AI Recommendations for You</h2>
          </div>
          <div className="space-y-3">
            {recommendedEvents.map(event => (
              <EventCard
                key={event._id}
                event={{ ...event, id: event._id }}
                isSaved={savedEvents.includes(event._id)}
                onToggleSave={() => handleToggleSave(event._id)}
                isRecommended
              />
            ))}
          </div>
        </div>
      )}

      {/* All Events */}
      <div className="mb-6">
        <h2 className="text-lg mb-3 text-gray-900 dark:text-gray-100">
          {showNearbyOnly ? 'Nearby Events' : 'Upcoming Events'}
        </h2>

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <Loader className="w-6 h-6 text-green-600 animate-spin" />
          </div>
        ) : error ? (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 text-red-800 dark:text-red-200">
            {error}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredEvents.length > 0 ? (
              filteredEvents.map(event => (
                <EventCard
                  key={event._id}
                  event={{ ...event, id: event._id }}
                  isSaved={savedEvents.includes(event._id)}
                  onToggleSave={() => handleToggleSave(event._id)}
                />
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400">No events found</p>
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                  Try adjusting your filters
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
