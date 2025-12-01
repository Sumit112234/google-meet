import React from 'react';
import {
  VideoConference,
  useParticipants,
  useTracks,
  ParticipantTile,
  TrackRefContext,
} from '@livekit/components-react';
import { Track } from 'livekit-client';

// Custom Grid Component
export function CustomVideoGrid() {
  const participants = useParticipants();
  const tracks = useTracks(
    [
      { source: Track.Source.Camera, withPlaceholder: true },
      { source: Track.Source.ScreenShare, withPlaceholder: false },
    ],
    { onlySubscribed: false }
  );

  // Calculate grid layout based on participant count
  const getGridClass = (count) => {
    if (count === 1) return 'grid-cols-1';
    if (count === 2) return 'grid-cols-2';
    if (count <= 4) return 'grid-cols-2 grid-rows-2';
    if (count <= 6) return 'grid-cols-3 grid-rows-2';
    if (count <= 9) return 'grid-cols-3 grid-rows-3';
    if (count <= 12) return 'grid-cols-4 grid-rows-3';
    return 'grid-cols-4 grid-rows-4';
  };

  return (
    <div className="w-full h-full bg-[#1a1a1a] p-4">
      <div
        className={`grid gap-2 w-full h-full ${getGridClass(tracks.length)}`}
        style={{ gridAutoRows: '1fr' }}
      >
        {tracks.map((track) => (
          <TrackRefContext.Provider value={track} key={track.publication.trackSid}>
            <div className="relative overflow-hidden rounded-lg border-2 border-[#2d2d2d] bg-black aspect-video">
              <ParticipantTile />
            </div>
          </TrackRefContext.Provider>
        ))}
      </div>
    </div>
  );
}

// Wrapper component to use in your app
export function CustomVideoConference({ chatMessageFormatter, SettingsComponent }) {
  return (
    <div className="w-full h-full relative">
      <style jsx global>{`
        /* Override LiveKit default styles */
        .lk-video-conference {
          background: #1a1a1a !important;
          height: 100% !important;
        }

        /* Participant tile styling */
        .lk-participant-tile {
          border: 2px solid #2d2d2d !important;
          border-radius: 8px !important;
          overflow: hidden !important;
          background: #000 !important;
        }

        /* Active speaker border */
        .lk-participant-tile[data-lk-speaking="true"] {
          border-color: #0078d4 !important;
          box-shadow: 0 0 0 2px #0078d4 !important;
        }

        /* Name tag styling */
        .lk-participant-metadata {
          position: absolute !important;
          bottom: 8px !important;
          left: 8px !important;
          background: rgba(0, 0, 0, 0.75) !important;
          padding: 6px 12px !important;
          border-radius: 6px !important;
          color: white !important;
          font-size: 14px !important;
          font-weight: 500 !important;
          backdrop-filter: blur(10px) !important;
          z-index: 10 !important;
        }

        /* Video element */
        .lk-participant-tile video {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
        }

        /* Camera off placeholder */
        .lk-participant-placeholder {
          background: linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%) !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }

        /* Avatar when camera is off */
        .lk-participant-placeholder::before {
          content: attr(data-lk-participant-name) !important;
          font-size: 48px !important;
          font-weight: 600 !important;
          color: #ffffff !important;
          width: 96px !important;
          height: 96px !important;
          border-radius: 50% !important;
          background: #0078d4 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          text-transform: uppercase !important;
        }

        /* Hide default control bar */
        .lk-control-bar {
          display: none !important;
        }

        /* Grid layout */
        .lk-grid-layout {
          padding: 16px !important;
          gap: 8px !important;
          display: grid !important;
          width: 100% !important;
          height: 100% !important;
        }

        /* Microphone icon */
        .lk-participant-metadata [data-lk-muted] {
          color: #ea4335 !important;
        }
      `}</style>
      
      <VideoConference
        chatMessageFormatter={chatMessageFormatter}
        SettingsComponent={SettingsComponent}
      />
    </div>
  );
}