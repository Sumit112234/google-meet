"use client"
import React, { useState, useEffect } from 'react';
import { Lock } from 'lucide-react';
import { useTheme } from '@/components/theme-provider';
import { useRouter } from 'next/navigation';

export default function MeetingLeftPage({ 
  onRejoin = () => console.log("Rejoining meeting"),
  onSubmitFeedback = () => console.log("Submit feedback"),
  redirectDelay = 10
}) {
  const [countdown, setCountdown] = useState(redirectDelay);
  const {theme} = useTheme();
  const [isDarkMode, setIsDarkMode] = useState(theme === 'dark');
  const router = useRouter();

  const onReturnHome = ()=>{
    router.push('/');
  }

  // Detect dark mode
//   useEffect(() => {
//     const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
//     setIsDarkMode(darkModeMediaQuery.matches);

//     const handler = (e) => setIsDarkMode(e.matches);
//     darkModeMediaQuery.addEventListener('change', handler);
//     return () => darkModeMediaQuery.removeEventListener('change', handler);
//   }, []);

  // Countdown timer
  useEffect(() => {
    if (countdown <= 0) {
      onReturnHome();
      return;
    }

    const timer = setInterval(() => {
      setCountdown(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown, onReturnHome]);

  const bgColor = isDarkMode ? 'bg-gray-950' : 'bg-gray-50';
  const textColor = isDarkMode ? 'text-gray-100' : 'text-gray-800';
  const textSecondary = isDarkMode ? 'text-gray-400' : 'text-gray-600';
  const cardBg = isDarkMode ? 'bg-gray-900' : 'bg-white';
  const borderColor = isDarkMode ? 'border-gray-800' : 'border-gray-200';

  return (
    <div className={`min-h-screen ${bgColor} flex flex-col items-center justify-center p-4`}>
      {/* Header with countdown */}
      <div className="absolute top-6 left-6 flex items-center gap-3">
        <div className="relative w-12 h-12">
          {/* Circular progress */}
          <svg className="w-12 h-12 transform -rotate-90">
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke={isDarkMode ? '#374151' : '#e5e7eb'}
              strokeWidth="3"
              fill="none"
            />
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke="#1a73e8"
              strokeWidth="3"
              fill="none"
              strokeDasharray={`${(countdown / redirectDelay) * 125.6} 125.6`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-sm font-medium ${textColor}`}>{countdown}</span>
          </div>
        </div>
        <span className={`text-sm ${textSecondary}`}>Returning to home screen</span>
      </div>

      {/* Main content */}
      <div className="max-w-2xl w-full text-center space-y-8">
        <h1 className={`text-4xl font-normal ${textColor} mb-8`}>
          You left the meeting
        </h1>

        {/* Action buttons */}
        <div className="flex justify-center gap-4 flex-wrap">
          <button
           onClick={() => router.back()}
            className={`px-8 py-3 rounded-full font-medium text-base transition-all border-2 ${
              isDarkMode 
                ? 'border-gray-600 text-gray-200 hover:bg-gray-800' 
                : 'border-gray-300 text-gray-700 hover:bg-gray-100'
            }`}
          >
            Rejoin
          </button>
          <button
            onClick={onReturnHome}
            className="px-8 py-3 bg-blue-600 text-white rounded-full font-medium text-base hover:bg-blue-700 transition-all"
          >
            Return to home screen
          </button>
        </div>

        {/* Submit feedback link */}
        <button
          onClick={onSubmitFeedback}
          className="text-blue-600 hover:underline font-medium"
        >
          Submit feedback
        </button>

        {/* Security info card */}
        <div className={`mt-12 ${cardBg} border ${borderColor} rounded-lg p-6 max-w-md mx-auto shadow-sm`}>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Lock className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="text-left flex-1">
              <h3 className={`font-medium ${textColor} mb-1`}>
                Your meeting is safe
              </h3>
              <p className={`text-sm ${textSecondary}`}>
                No one can join a meeting unless invited or admitted by the host
              </p>
              <button className="text-blue-600 hover:underline text-sm font-medium mt-2">
                Learn more
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}