import { useState } from 'react';
import { ChevronRight, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface OnboardingProps {
  onComplete: (interests: string[]) => void;
}

const AVAILABLE_INTERESTS = [
  { id: 'tech', label: 'Technology', icon: '💻', color: 'bg-blue-500' },
  { id: 'ai', label: 'AI & ML', icon: '🤖', color: 'bg-purple-500' },
  { id: 'startup', label: 'Startups', icon: '🚀', color: 'bg-green-500' },
  { id: 'fashion', label: 'Fashion', icon: '👗', color: 'bg-pink-500' },
  { id: 'design', label: 'Design', icon: '🎨', color: 'bg-orange-500' },
  { id: 'business', label: 'Business', icon: '💼', color: 'bg-yellow-500' },
  { id: 'ted', label: 'TED Talks', icon: '🎤', color: 'bg-red-500' },
  { id: 'hackathon', label: 'Hackathons', icon: '⚡', color: 'bg-indigo-500' },
  { id: 'networking', label: 'Networking', icon: '🤝', color: 'bg-teal-500' },
  { id: 'innovation', label: 'Innovation', icon: '💡', color: 'bg-cyan-500' },
];

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { updatePreferences } = useAuth();

  const toggleInterest = (interestId: string) => {
    setSelectedInterests(prev =>
      prev.includes(interestId)
        ? prev.filter(id => id !== interestId)
        : [...prev, interestId]
    );
  };

  const handleContinue = async () => {
    if (step === 1) {
      setStep(2);
    } else if (selectedInterests.length >= 3) {
      setIsLoading(true);
      try {
        await updatePreferences(selectedInterests, 50, 'weekly', true);
        onComplete(selectedInterests);
      } catch (error) {
        console.error('Failed to update preferences:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 via-yellow-400 to-red-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {step === 1 ? (
          <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
            <div className="mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-yellow-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl mb-2">
                Welcome to <span className="bg-gradient-to-r from-green-600 to-red-600 bg-clip-text text-transparent">EventHub</span>
              </h1>
              <p className="text-gray-600">
                Discover amazing tech events in Harare
              </p>
            </div>

            <div className="mb-8 flex justify-center gap-1">
              <div className="w-3 h-3 rounded-full bg-black"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-600"></div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3 text-left">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">📍</span>
                </div>
                <div>
                  <h3 className="mb-1">Nearby Events</h3>
                  <p className="text-sm text-gray-600">Find events happening around you in real-time</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-left">
                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">🤖</span>
                </div>
                <div>
                  <h3 className="mb-1">AI Recommendations</h3>
                  <p className="text-sm text-gray-600">Personalized event suggestions just for you</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-left">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">🔔</span>
                </div>
                <div>
                  <h3 className="mb-1">Never Miss Out</h3>
                  <p className="text-sm text-gray-600">Get notified about events you love</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleContinue}
              className="w-full bg-gradient-to-r from-green-600 to-yellow-500 text-white py-3 px-6 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-shadow"
            >
              Get Started
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <div className="mb-6">
              <h2 className="text-2xl mb-2">Choose Your Interests</h2>
              <p className="text-gray-600">
                Select at least 3 topics you're interested in
              </p>
              <div className="mt-4 bg-gray-100 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-green-600 to-yellow-500 h-full transition-all"
                  style={{ width: `${Math.min((selectedInterests.length / 3) * 100, 100)}%` }}
                />
              </div>
              <p className="text-sm text-gray-500 mt-2">
                {selectedInterests.length}/3 selected
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              {AVAILABLE_INTERESTS.map(interest => (
                <button
                  key={interest.id}
                  onClick={() => toggleInterest(interest.id)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    selectedInterests.includes(interest.id)
                      ? 'border-green-600 bg-green-50 scale-95'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-3xl mb-2">{interest.icon}</div>
                  <div className="text-sm">{interest.label}</div>
                </button>
              ))}
            </div>

            <button
              onClick={handleContinue}
              disabled={selectedInterests.length < 3 || isLoading}
              className={`w-full py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all ${
                selectedInterests.length >= 3 && !isLoading
                  ? 'bg-gradient-to-r from-green-600 to-yellow-500 text-white hover:shadow-lg'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {isLoading ? 'Saving...' : 'Continue'}
              {!isLoading && <ChevronRight className="w-5 h-5" />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
