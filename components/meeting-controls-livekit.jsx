"use client"
import React, { useState } from 'react';
import { Mic, MicOff, Video, VideoOff, MonitorUp, MessageSquare, Users, Hand, MoreVertical, Phone } from 'lucide-react';
import { PhoneOff,  Settings } from "lucide-react"
import { useLocalParticipant } from "@livekit/components-react"
import { updateParticipantState } from "@/lib/realtime"
import EmojiReactionPicker from './EmojiReactionPicker';

export function MeetingControlsLivekit({
  meetingId,
  participant,
  isHost,
  onLeave,
  onToggleChat,
  onToggleParticipants,
  showChat,
  showParticipants,
}) {
  console.log(meetingId )

  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  const { localParticipant } = useLocalParticipant()
  const [videoQuality, setVideoQuality] = useState("720p")
  const [hasRaisedHand, setHasRaisedHand] = useState(false)
  const [isScreenSharing, setIsScreenSharing] = useState(false)

  const isMicEnabled = localParticipant?.isMicrophoneEnabled ?? false
  const isCameraEnabled = localParticipant?.isCameraEnabled ?? false

  const toggleMic = async () => {
    await localParticipant?.setMicrophoneEnabled(!isMicEnabled)
    await updateParticipantState(meetingId, participant.id, { isMicOn: !isMicEnabled })
  }

  const toggleCamera = async () => {
    await localParticipant?.setCameraEnabled(!isCameraEnabled)
    await updateParticipantState(meetingId, participant.id, { isVideoOn: !isCameraEnabled })
  }

  const toggleScreenShare = async () => {
    try {
      if (isScreenSharing) {
        await localParticipant?.setScreenShareEnabled(false)
        setIsScreenSharing(false)
        await updateParticipantState(meetingId, participant.id, { isPresenting: false })
      } else {
        await localParticipant?.setScreenShareEnabled(true, {
          audio: true, // Include system audio
          selfBrowserSurface: "include",
          surfaceSwitching: "include",
        })
        setIsScreenSharing(true)
        await updateParticipantState(meetingId, participant.id, { isPresenting: true })
      }
    } catch (error) {
      console.error("[v0] Screen share error:", error)
      setIsScreenSharing(false)
    }
  }

  const toggleRaiseHand = async () => {
    const newState = !hasRaisedHand
    setHasRaisedHand(newState)
    await updateParticipantState(meetingId, participant.id, { hasRaisedHand: newState })
  }

  const changeVideoQuality = async (quality) => {
    setVideoQuality(quality)
    // Livekit handles quality automatically, this is for UI feedback
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#202124] py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left side - Meeting info */}
        <div className="flex items-center gap-2 text-white text-sm font-medium">
          <span>7:29 PM</span>
          <span className="text-gray-400">|</span>
          <span>vdd-damm-wiw</span>
        </div>

        {/* Center - Main controls */}
        <div className="flex items-center gap-2">
          {/* Microphone */}
          <div className="relative">
            <button
              onClick={() => {toggleMic();setIsMuted(!isMuted)}}
              className={`p-4 rounded-full transition-colors ${
                isMuted 
                  ? 'bg-[#EA4335] hover:bg-[#d33426]' 
                  : 'bg-[#3C4043] hover:bg-[#4d5156]'
              }`}
            >
              {isMuted ? (
                <MicOff className="w-6 h-6 text-white" />
              ) : (
                <Mic className="w-6 h-6 text-white" />
              )}
            </button>
            <button className="absolute -top-1 -right-1 bg-[#3C4043] hover:bg-[#4d5156] p-1 rounded-full">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </button>
          </div>

          {/* Video */}
          <div className="relative">
            <button
              onClick={() => {toggleCamera(); setIsVideoOff(!isVideoOff)}}
              className={`p-4 rounded-full transition-colors ${
                isVideoOff 
                  ? 'bg-[#EA4335] hover:bg-[#d33426]' 
                  : 'bg-[#3C4043] hover:bg-[#4d5156]'
              }`}
            >
              {isVideoOff ? (
                <VideoOff className="w-6 h-6 text-white" />
              ) : (
                <Video className="w-6 h-6 text-white" />
              )}
            </button>
            <button className="absolute -top-1 -right-1 bg-[#3C4043] hover:bg-[#4d5156] p-1 rounded-full">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </button>
          </div>

          {/* Screen Share */}
          <button onClick={toggleScreenShare} className="p-4 rounded-full bg-[#3C4043] hover:bg-[#4d5156] transition-colors">
            <MonitorUp className="w-6 h-6 text-white" />
          </button>

          {/* Emoji/Reactions */}
          {/* <button className="p-4 rounded-full bg-[#3C4043] hover:bg-[#4d5156] transition-colors">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button> */}

          <EmojiReactionPicker/>

          {/* Captions */}
          <button onClick={onToggleChat} className="p-4 rounded-full bg-[#3C4043] hover:bg-[#4d5156] transition-colors">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
          </button>

          {/* Raise Hand */}
          <button
            onClick={toggleRaiseHand}
            className={`p-4 rounded-full transition-colors ${
              hasRaisedHand 
                ? 'bg-[#8AB4F8] hover:bg-[#7aa3e7]' 
                : 'bg-[#3C4043] hover:bg-[#4d5156]'
            }`}
          >
            <Hand className="w-6 h-6 text-white" />
          </button>

          {/* More Options */}
          <button className="p-4 rounded-full bg-[#3C4043] hover:bg-[#4d5156] transition-colors">
            <MoreVertical className="w-6 h-6 text-white" />
          </button>

          {/* Leave Call */}
          <button
            onClick={onLeave}
            className="p-4 rounded-full bg-[#EA4335] hover:bg-[#d33426] transition-colors ml-2"
          >
            <Phone className="w-6 h-6 text-white transform rotate-135" />
          </button>
        </div>

        {/* Right side - Additional controls */}
        <div className="flex items-center gap-2">
          <button className="p-3 rounded-full bg-transparent hover:bg-[#3C4043] transition-colors relative">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </button>

          <button 
            onClick={onToggleParticipants}
            className="p-3 rounded-full bg-transparent hover:bg-[#3C4043] transition-colors relative"
          >
            <Users className="w-5 h-5 text-white" />
            <span className="absolute -top-1 -right-1 bg-[#EA4335] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
              1
            </span>
          </button>

          <button 
            onClick={onToggleChat}
            className="p-3 rounded-full bg-transparent hover:bg-[#3C4043] transition-colors"
          >
            <MessageSquare className="w-5 h-5 text-white" />
          </button>

          <button className="p-3 rounded-full bg-transparent hover:bg-[#3C4043] transition-colors">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>

          <button className="p-3 rounded-full bg-transparent hover:bg-[#3C4043] transition-colors">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};



export { MeetingControlsLivekit as MeetingControls };


// "use client"

// import { Button } from "@/components/ui/button"
// import { Video, VideoOff, Mic, MicOff, MonitorUp, PhoneOff, Hand, MessageSquare, Users, Settings } from "lucide-react"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import { cn } from "@/lib/utils"
// import { useLocalParticipant } from "@livekit/components-react"
// import { useState } from "react"
// import { updateParticipantState } from "@/lib/realtime"

// export function MeetingControlsLivekit({
//   meetingId,
//   participant,
//   isHost,
//   onLeave,
//   onToggleChat,
//   onToggleParticipants,
//   showChat,
//   showParticipants,
// }) {
//   const { localParticipant } = useLocalParticipant()
//   const [videoQuality, setVideoQuality] = useState("720p")
//   const [hasRaisedHand, setHasRaisedHand] = useState(false)
//   const [isScreenSharing, setIsScreenSharing] = useState(false)

//   const isMicEnabled = localParticipant?.isMicrophoneEnabled ?? false
//   const isCameraEnabled = localParticipant?.isCameraEnabled ?? false

//   const toggleMic = async () => {
//     await localParticipant?.setMicrophoneEnabled(!isMicEnabled)
//     await updateParticipantState(meetingId, participant.id, { isMicOn: !isMicEnabled })
//   }

//   const toggleCamera = async () => {
//     await localParticipant?.setCameraEnabled(!isCameraEnabled)
//     await updateParticipantState(meetingId, participant.id, { isVideoOn: !isCameraEnabled })
//   }

//   const toggleScreenShare = async () => {
//     try {
//       if (isScreenSharing) {
//         await localParticipant?.setScreenShareEnabled(false)
//         setIsScreenSharing(false)
//         await updateParticipantState(meetingId, participant.id, { isPresenting: false })
//       } else {
//         await localParticipant?.setScreenShareEnabled(true, {
//           audio: true, // Include system audio
//           selfBrowserSurface: "include",
//           surfaceSwitching: "include",
//         })
//         setIsScreenSharing(true)
//         await updateParticipantState(meetingId, participant.id, { isPresenting: true })
//       }
//     } catch (error) {
//       console.error("[v0] Screen share error:", error)
//       setIsScreenSharing(false)
//     }
//   }

//   const toggleRaiseHand = async () => {
//     const newState = !hasRaisedHand
//     setHasRaisedHand(newState)
//     await updateParticipantState(meetingId, participant.id, { hasRaisedHand: newState })
//   }

//   const changeVideoQuality = async (quality) => {
//     setVideoQuality(quality)
//     // Livekit handles quality automatically, this is for UI feedback
//   }

//   return (
//     <div className="fixed bottom-0 left-0 right-0 p-2 sm:p-4 md:p-6 flex justify-center bg-gradient-to-t from-black/80 to-transparent z-50">
//       <div className="bg-card/95 backdrop-blur-lg rounded-xl md:rounded-2xl shadow-2xl border border-border p-2 md:p-4 w-full max-w-4xl">
//         <TooltipProvider>
//           <div className="flex items-center justify-between gap-1 sm:gap-2 md:gap-3">
//             {/* Mic Control */}
//             <Tooltip>
//               <TooltipTrigger asChild>
//                 <Button
//                   size="lg"
//                   variant={isMicEnabled ? "default" : "destructive"}
//                   onClick={toggleMic}
//                   className="rounded-full h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14"
//                 >
//                   {isMicEnabled ? (
//                     <Mic className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
//                   ) : (
//                     <MicOff className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
//                   )}
//                 </Button>
//               </TooltipTrigger>
//               <TooltipContent>
//                 <p>{isMicEnabled ? "Mute" : "Unmute"}</p>
//               </TooltipContent>
//             </Tooltip>

//             {/* Video Control */}
//             <Tooltip>
//               <TooltipTrigger asChild>
//                 <Button
//                   size="lg"
//                   variant={isCameraEnabled ? "default" : "destructive"}
//                   onClick={toggleCamera}
//                   className="rounded-full h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14"
//                 >
//                   {isCameraEnabled ? (
//                     <Video className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
//                   ) : (
//                     <VideoOff className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
//                   )}
//                 </Button>
//               </TooltipTrigger>
//               <TooltipContent>
//                 <p>{isCameraEnabled ? "Turn off camera" : "Turn on camera"}</p>
//               </TooltipContent>
//             </Tooltip>

//             {/* Screen Share */}
//             <Tooltip>
//               <TooltipTrigger asChild>
//                 <Button
//                   size="lg"
//                   variant={isScreenSharing ? "secondary" : "outline"}
//                   onClick={toggleScreenShare}
//                   className={cn(
//                     "rounded-full h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14",
//                     isScreenSharing && "bg-green-600 hover:bg-green-700 text-white",
//                   )}
//                 >
//                   <MonitorUp className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
//                 </Button>
//               </TooltipTrigger>
//               <TooltipContent>
//                 <p>{isScreenSharing ? "Stop presenting" : "Present screen"}</p>
//               </TooltipContent>
//             </Tooltip>

//             <div className="hidden sm:block h-8 md:h-10 w-px bg-border mx-1 md:mx-2" />

//             {/* Raise Hand */}
//             <Tooltip>
//               <TooltipTrigger asChild>
//                 <Button
//                   size="lg"
//                   variant={hasRaisedHand ? "secondary" : "outline"}
//                   onClick={toggleRaiseHand}
//                   className={cn(
//                     "rounded-full h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14",
//                     hasRaisedHand && "bg-yellow-500 hover:bg-yellow-600 text-white",
//                   )}
//                 >
//                   <Hand className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
//                 </Button>
//               </TooltipTrigger>
//               <TooltipContent>
//                 <p>{hasRaisedHand ? "Lower hand" : "Raise hand"}</p>
//               </TooltipContent>
//             </Tooltip>

//             {/* Chat */}
//             <Tooltip>
//               <TooltipTrigger asChild>
//                 <Button
//                   size="lg"
//                   variant={showChat ? "secondary" : "outline"}
//                   onClick={onToggleChat}
//                   className="rounded-full h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14"
//                 >
//                   <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
//                 </Button>
//               </TooltipTrigger>
//               <TooltipContent>
//                 <p>Toggle chat</p>
//               </TooltipContent>
//             </Tooltip>

//             {/* Participants */}
//             <Tooltip>
//               <TooltipTrigger asChild>
//                 <Button
//                   size="lg"
//                   variant={showParticipants ? "secondary" : "outline"}
//                   onClick={onToggleParticipants}
//                   className="rounded-full h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14"
//                 >
//                   <Users className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
//                 </Button>
//               </TooltipTrigger>
//               <TooltipContent>
//                 <p>View participants</p>
//               </TooltipContent>
//             </Tooltip>

//             {/* Settings */}
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button
//                   size="lg"
//                   variant="outline"
//                   className="rounded-full h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 bg-transparent"
//                 >
//                   <Settings className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent align="end" className="w-48">
//                 <DropdownMenuLabel>Video Quality</DropdownMenuLabel>
//                 <DropdownMenuSeparator />
//                 <DropdownMenuItem onClick={() => changeVideoQuality("360p")}>
//                   360p {videoQuality === "360p" && "✓"}
//                 </DropdownMenuItem>
//                 <DropdownMenuItem onClick={() => changeVideoQuality("480p")}>
//                   480p {videoQuality === "480p" && "✓"}
//                 </DropdownMenuItem>
//                 <DropdownMenuItem onClick={() => changeVideoQuality("720p")}>
//                   720p (Default) {videoQuality === "720p" && "✓"}
//                 </DropdownMenuItem>
//                 <DropdownMenuItem onClick={() => changeVideoQuality("1080p")}>
//                   1080p {videoQuality === "1080p" && "✓"}
//                 </DropdownMenuItem>
//               </DropdownMenuContent>
//             </DropdownMenu>

//             <div className="hidden sm:block h-8 md:h-10 w-px bg-border mx-1 md:mx-2" />

//             {/* Leave Meeting */}
//             <Tooltip>
//               <TooltipTrigger asChild>
//                 <Button
//                   size="lg"
//                   variant="destructive"
//                   onClick={onLeave}
//                   className="rounded-full h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 bg-red-600 hover:bg-red-700"
//                 >
//                   <PhoneOff className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
//                 </Button>
//               </TooltipTrigger>
//               <TooltipContent>
//                 <p>Leave meeting</p>
//               </TooltipContent>
//             </Tooltip>
//           </div>
//         </TooltipProvider>
//       </div>
//     </div>
//   )
// }

// export { MeetingControlsLivekit as MeetingControls }
