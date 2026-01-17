import { Calendar, MapPin, Bookmark, Sparkles } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  distance: number;
  tags: string[];
  attendees: number;
  imageUrl?: string;
}

interface EventCardProps {
  event: Event;
  isSaved: boolean;
  onToggleSave: (eventId: string) => void;
  isRecommended?: boolean;
}

export function EventCard({ event, isSaved, onToggleSave, isRecommended }: EventCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow">
      {/* Header with image or gradient */}
      <div className="relative h-40 bg-gradient-to-br from-green-500 via-yellow-400 to-red-500 overflow-hidden">
        {event.imageUrl && (
          <img
            src={event.imageUrl}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
          {isRecommended && (
            <span className="bg-purple-500 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              AI Pick
            </span>
          )}
          <button
            onClick={() => onToggleSave(event.id)}
            className="ml-auto bg-white/90 dark:bg-gray-800/90 p-2 rounded-full hover:scale-110 transition-transform"
          >
            <Bookmark
              className="w-5 h-5"
              fill={isSaved ? 'currentColor' : 'none'}
              className={isSaved ? 'text-yellow-500' : 'text-gray-700 dark:text-gray-300'}
            />
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <h3 className="text-white text-lg">{event.title}</h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
          {event.description}
        </p>

        {/* Date & Time */}
        <div className="flex items-center gap-2 mb-2">
          <Calendar className="w-4 h-4 text-green-600 dark:text-green-400" />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            {event.date} • {event.time}
          </span>
        </div>

        {/* Venue & Distance */}
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="w-4 h-4 text-red-600 dark:text-red-400" />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            {event.venue} • {event.distance}km away
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {event.tags.map(tag => (
            <span
              key={tag}
              className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs px-3 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {event.attendees}+ attending
          </span>
          <button className="bg-gradient-to-r from-green-600 to-yellow-500 text-white px-4 py-2 rounded-lg text-sm hover:shadow-md transition-shadow">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
