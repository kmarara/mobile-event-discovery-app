import { useState } from 'react';
import { Settings, Edit2, ChevronRight } from 'lucide-react';
import { EventCard } from './EventCard';
import { events } from '../data/events';

interface ProfileProps {
  interests: string[];
  savedEvents: string[];
  onToggleSave: (eventId: string) => void;
  onUpdateInterests: (interests: string[]) => void;
}

const AVAILABLE_INTERESTS = [
  { id: 'tech', label: 'Technology', icon: '💻' },
  { id: 'ai', label: 'AI & ML', icon: '🤖' },
  { id: 'startup', label: 'Startups', icon: '🚀' },
  { id: 'fashion', label: 'Fashion', icon: '👗' },
  { id: 'design', label: 'Design', icon: '🎨' },
  { id: 'business', label: 'Business', icon: '💼' },
  { id: 'ted', label: 'TED Talks', icon: '🎤' },
  { id: 'hackathon', label: 'Hackathons', icon: '⚡' },
  { id: 'networking', label: 'Networking', icon: '🤝' },
  { id: 'innovation', label: 'Innovation', icon: '💡' },
];

export function Profile({ interests, savedEvents, onToggleSave, onUpdateInterests }: ProfileProps) {
  const [isEditingInterests, setIsEditingInterests] = useState(false);
  const [tempInterests, setTempInterests] = useState(interests);

  const savedEventsList = events.filter(event => savedEvents.includes(event.id));

  const handleSaveInterests = () => {
    onUpdateInterests(tempInterests);
    localStorage.setItem('userInterests', JSON.stringify(tempInterests));
    setIsEditingInterests(false);
  };

  const toggleInterest = (interestId: string) => {
    setTempInterests(prev =>
      prev.includes(interestId)
        ? prev.filter(id => id !== interestId)
        : [...prev, interestId]
    );
  };

  return (
    <div className="px-4 py-6 max-w-2xl mx-auto">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-green-500 via-yellow-400 to-red-500 rounded-2xl p-6 mb-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl">
              👤
            </div>
            <div>
              <h2 className="text-xl">Tech Enthusiast</h2>
              <p className="text-sm text-white/80">Harare, Zimbabwe 🇿🇼</p>
            </div>
          </div>
          <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="text-center">
            <div className="text-2xl">{savedEvents.length}</div>
            <div className="text-xs text-white/80">Saved</div>
          </div>
          <div className="text-center">
            <div className="text-2xl">{interests.length}</div>
            <div className="text-xs text-white/80">Interests</div>
          </div>
          <div className="text-center">
            <div className="text-2xl">12</div>
            <div className="text-xs text-white/80">Attended</div>
          </div>
        </div>
      </div>

      {/* Interests Section */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 mb-6 shadow-md border border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg text-gray-900 dark:text-gray-100">My Interests</h3>
          <button
            onClick={() => setIsEditingInterests(!isEditingInterests)}
            className="text-green-600 dark:text-green-400 text-sm flex items-center gap-1"
          >
            <Edit2 className="w-4 h-4" />
            {isEditingInterests ? 'Cancel' : 'Edit'}
          </button>
        </div>

        {isEditingInterests ? (
          <>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {AVAILABLE_INTERESTS.map(interest => (
                <button
                  key={interest.id}
                  onClick={() => toggleInterest(interest.id)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    tempInterests.includes(interest.id)
                      ? 'border-green-600 bg-green-50 dark:bg-green-900/20'
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <div className="text-2xl mb-1">{interest.icon}</div>
                  <div className="text-xs text-gray-900 dark:text-gray-100">{interest.label}</div>
                </button>
              ))}
            </div>
            <button
              onClick={handleSaveInterests}
              disabled={tempInterests.length < 3}
              className={`w-full py-2 rounded-lg transition-colors ${
                tempInterests.length >= 3
                  ? 'bg-gradient-to-r from-green-600 to-yellow-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
              }`}
            >
              Save Changes
            </button>
          </>
        ) : (
          <div className="flex flex-wrap gap-2">
            {interests.map(interestId => {
              const interest = AVAILABLE_INTERESTS.find(i => i.id === interestId);
              return interest ? (
                <span
                  key={interestId}
                  className="bg-gradient-to-r from-green-600 to-yellow-500 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1"
                >
                  <span>{interest.icon}</span>
                  {interest.label}
                </span>
              ) : null;
            })}
          </div>
        )}
      </div>

      {/* Saved Events */}
      <div className="mb-6">
        <h3 className="text-lg mb-3 text-gray-900 dark:text-gray-100">
          Saved Events ({savedEvents.length})
        </h3>
        {savedEventsList.length > 0 ? (
          <div className="space-y-3">
            {savedEventsList.map(event => (
              <EventCard
                key={event.id}
                event={event}
                isSaved={true}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center border border-gray-100 dark:border-gray-700">
            <div className="text-5xl mb-3">📌</div>
            <p className="text-gray-500 dark:text-gray-400 mb-2">No saved events yet</p>
            <p className="text-sm text-gray-400 dark:text-gray-500">
              Browse events and save the ones you like
            </p>
          </div>
        )}
      </div>

      {/* Settings Options */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md border border-gray-100 dark:border-gray-700">
        <button className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-700">
          <span className="text-gray-900 dark:text-gray-100">Notifications</span>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
        <button className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-700">
          <span className="text-gray-900 dark:text-gray-100">Privacy Settings</span>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
        <button className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          <span className="text-gray-900 dark:text-gray-100">About</span>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
      </div>
    </div>
  );
}
