import React, { useState, useRef, useEffect } from 'react';

export default function EmojiReactionPicker() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef(null);
  const pickerRef = useRef(null);

  const emojis = ['👍', '❤️', '😂', '😮', '😢', '🎉', '👏', '🔥'];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleEmojiClick = (emoji) => {
    console.log('Selected emoji:', emoji);
    setIsOpen(false);
  };

  return (
    <div className="flex items-center justify-center">
      <div className="relative">
        {/* Emoji Picker Tooltip */}
        {isOpen && (
          <div
            ref={pickerRef}
            className="absolute bottom-full mb-3 left-1/2 transform -translate-x-1/2 bg-[#3C4043] rounded-full px-3 py-2 shadow-lg animate-fadeIn"
            style={{
              animation: 'slideUp 0.2s ease-out'
            }}
          >
            <div className="flex gap-2">
              {emojis.map((emoji, index) => (
                <button
                  key={index}
                  onClick={() => handleEmojiClick(emoji)}
                  className="w-10 h-10 flex items-center justify-center text-2xl hover:bg-[#5f6368] rounded-full transition-all hover:scale-110"
                  aria-label={`React with ${emoji}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
            {/* Arrow pointer */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
              <div className="w-3 h-3 bg-[#3C4043] rotate-45"></div>
            </div>
          </div>
        )}

        {/* Main Button */}
        <button
          ref={buttonRef}
          onClick={() => setIsOpen(!isOpen)}
          className="p-4 rounded-full bg-[#3C4043] hover:bg-[#4d5156] transition-colors"
          aria-label="Open emoji reactions"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </button>
      </div>

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translate(-50%, 10px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
      `}</style>
    </div>
  );
}