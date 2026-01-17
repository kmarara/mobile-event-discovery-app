import { ArrowLeft, Mail, Globe, Heart } from 'lucide-react';

interface AboutProps {
  onBack: () => void;
  isDarkMode: boolean;
}

export function About({ onBack, isDarkMode }: AboutProps) {
  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`sticky top-0 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b px-4 py-4 flex items-center gap-3`}>
        <button onClick={onBack} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>About</h1>
      </div>

      <div className="max-w-2xl mx-auto p-4 space-y-6">
        {/* App Hero */}
        <div className="text-center py-8">
          <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-500 via-yellow-400 to-red-500 flex items-center justify-center`}>
            <span className="text-3xl">🎉</span>
          </div>
          <h2 className={`text-3xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Event Discovery
          </h2>
          <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Never Miss an Event Again
          </p>
        </div>

        {/* Description */}
        <div className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
          <h3 className={`text-lg font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            About Event Discovery
          </h3>
          <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} leading-relaxed`}>
            Event Discovery is your personal event finder. We help you discover local events that match your interests,
            whether you're into tech conferences, fashion shows, startup networking events, art exhibitions, or anything in between.
          </p>
        </div>

        {/* Features */}
        <div className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
          <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Key Features
          </h3>
          <ul className="space-y-3">
            {[
              { icon: '📍', title: 'Smart Location-Based Discovery', desc: 'Find events near you with real-time geolocation' },
              { icon: '⭐', title: 'AI-Powered Recommendations', desc: 'Get personalized event suggestions based on your interests' },
              { icon: '🔔', title: 'Smart Notifications', desc: 'Never miss an event with intelligent reminders' },
              { icon: '💾', title: 'Save Your Favorites', desc: 'Bookmark events and access them anytime' },
              { icon: '🌍', title: 'Multi-Source Discovery', desc: 'Events from Eventbrite, Ticketmaster, and local sources' },
              { icon: '🌙', title: 'Dark Mode Support', desc: 'Easy on the eyes, day or night' }
            ].map((feature, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="text-2xl flex-shrink-0">{feature.icon}</span>
                <div>
                  <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {feature.title}
                  </p>
                  <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {feature.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* How It Works */}
        <div className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
          <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            How It Works
          </h3>
          <div className="space-y-4">
            {[
              { step: 1, title: 'Sign Up', desc: 'Create your account and choose your interests' },
              { step: 2, title: 'Enable Location', desc: 'Allow access to your location for nearby events' },
              { step: 3, title: 'Discover Events', desc: 'Browse events tailored to your preferences' },
              { step: 4, title: 'Save & Get Notified', desc: 'Save events and receive smart reminders' }
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className={`flex-shrink-0 w-8 h-8 rounded-full font-bold flex items-center justify-center ${isDarkMode ? 'bg-green-900 text-green-200' : 'bg-green-100 text-green-700'}`}>
                  {item.step}
                </div>
                <div>
                  <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {item.title}
                  </p>
                  <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6`}>
          <h3 className={`text-lg font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Technology
          </h3>
          <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Built with cutting-edge technologies for speed, reliability, and beautiful design:
          </p>
          <div className="grid grid-cols-2 gap-3">
            {['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Geolocation API', 'JWT Auth'].map(tech => (
              <div key={tech} className={`px-3 py-2 rounded-lg text-sm text-center ${isDarkMode ? 'bg-gray-700 text-gray-200' : 'bg-gray-100 text-gray-700'}`}>
                {tech}
              </div>
            ))}
          </div>
        </div>

        {/* Contact & Links */}
        <div className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-6 space-y-3`}>
          <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Connect With Us
          </h3>
          <a href="mailto:support@eventdiscovery.com" className={`flex items-center gap-3 p-3 rounded-lg ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition`}>
            <Mail className="w-5 h-5 text-blue-600" />
            <div>
              <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Email Support</p>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>support@eventdiscovery.com</p>
            </div>
          </a>
          <a href="#" className={`flex items-center gap-3 p-3 rounded-lg ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition`}>
            <Globe className="w-5 h-5 text-green-600" />
            <div>
              <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Website</p>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>www.eventdiscovery.com</p>
            </div>
          </a>
        </div>

        {/* Version & Made With Love */}
        <div className="text-center py-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Made with</span>
            <Heart className="w-5 h-5 text-red-600" />
            <span className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>for event lovers</span>
          </div>
          <p className={`text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
            Version 1.0.0 • © 2026 Event Discovery
          </p>
        </div>
      </div>
    </div>
  );
}
