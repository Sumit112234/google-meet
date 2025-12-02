"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Video, VideoOff, Mic, MicOff, ArrowRight,MoreVertical, Settings } from "lucide-react"
import { useTheme } from '@/components/theme-provider';
import { useRouter } from "next/navigation"

export function PreJoin1({ meeting, onJoin, isGuest, userName: initialName }) {
  const [name, setName] = useState(initialName || "")
  const [cameraOn, setCameraOn] = useState(true)
  const [micOn, setMicOn] = useState(true)
  const [stream, setStream] = useState(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const getMedia = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            frameRate: { ideal: 30 },
          },
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        })
        setStream(mediaStream)

        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream
        }
      } catch (error) {
        console.error("Error accessing media devices:", error)
        setCameraOn(false)
        setMicOn(false)
      }
    }

    getMedia()

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop())
      }
    }
  }, [])

  useEffect(() => {
    if (stream) {
      const videoTrack = stream.getVideoTracks()[0]
      if (videoTrack) {
        videoTrack.enabled = cameraOn
      }

      const audioTrack = stream.getAudioTracks()[0]
      if (audioTrack) {
        audioTrack.enabled = micOn
      }
    }
  }, [cameraOn, micOn, stream])

  const toggleCamera = () => setCameraOn(!cameraOn)
  const toggleMic = () => setMicOn(!micOn)

  const handleJoin = () => {
    if (isGuest && !name.trim()) {
      return
    }
    onJoin({ name: name.trim(), cameraOn, micOn })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-black dark:via-purple-950/30 dark:to-black p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-xl md:text-2xl">Ready to join??</CardTitle>
          <CardDescription>Meeting: {meeting?.title || "Untitled Meeting"}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 md:space-y-6">
          {/* Name Input for Guests */}
          {isGuest && (
            <div className="space-y-2">
              <Label htmlFor="name">Your Name</Label>
              <Input
                id="name"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          {/* Video Preview */}
          <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
            {cameraOn && stream ? (
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover mirror" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                <Avatar className="h-16 w-16 md:h-24 md:w-24">
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl md:text-3xl">
                    {(name || initialName || "U")[0].toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-3 md:gap-4">
            <Button
              size="lg"
              variant={micOn ? "default" : "destructive"}
              onClick={toggleMic}
              className="rounded-full h-12 w-12 md:h-14 md:w-14"
            >
              {micOn ? <Mic className="h-5 w-5 md:h-6 md:w-6" /> : <MicOff className="h-5 w-5 md:h-6 md:w-6" />}
            </Button>
            <Button
              size="lg"
              variant={cameraOn ? "default" : "destructive"}
              onClick={toggleCamera}
              className="rounded-full h-12 w-12 md:h-14 md:w-14"
            >
              {cameraOn ? <Video className="h-5 w-5 md:h-6 md:w-6" /> : <VideoOff className="h-5 w-5 md:h-6 md:w-6" />}
            </Button>
          </div>
        </CardContent>
        <CardFooter>
          <Button size="lg" className="w-full" onClick={handleJoin} disabled={isGuest && !name.trim()}>
            Join Meeting
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </CardFooter>
      </Card>

      <style jsx>{`
        .mirror {
          transform: scaleX(-1);
        }
      `}</style>
    </div>
  )
}


export  function PreJoin({ 
  meeting = { title: "Sample Meeting" }, 
  onJoin = (data) => console.log("Joining with:", data), 
  isGuest = true, 
  userName: initialName = "" 
}) {
  const [name, setName] = useState(initialName || '');
  const [isMicOn, setIsMicOn] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [stream, setStream] = useState(null);
  const [devices, setDevices] = useState({
    microphones: [],
    speakers: [],
    cameras: []
  });
  const [selectedDevices, setSelectedDevices] = useState({
    microphone: '',
    speaker: '',
    camera: ''
  });

  const { theme } = useTheme();
 
  const router = useRouter();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const videoRef = useRef(null);

  // Detect dark mode
  // useEffect(() => {
  //   const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  //   setIsDarkMode(darkModeMediaQuery.matches);

  //   const handler = (e) => setIsDarkMode(e.matches);
  //   darkModeMediaQuery.addEventListener('change', handler);
  //   return () => darkModeMediaQuery.removeEventListener('change', handler);
  // }, []);

  // Get all available media devices
  useEffect(() => {
    const getDevices = async () => {
      try {
        await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        const deviceList = await navigator.mediaDevices.enumerateDevices();
        
        const microphones = deviceList.filter(device => device.kind === 'audioinput');
        const speakers = deviceList.filter(device => device.kind === 'audiooutput');
        const cameras = deviceList.filter(device => device.kind === 'videoinput');
        
        setDevices({ microphones, speakers, cameras });
        
        if (microphones.length > 0 && !selectedDevices.microphone) {
          setSelectedDevices(prev => ({ ...prev, microphone: microphones[0].deviceId }));
        }
        if (speakers.length > 0 && !selectedDevices.speaker) {
          setSelectedDevices(prev => ({ ...prev, speaker: speakers[0].deviceId }));
        }
        if (cameras.length > 0 && !selectedDevices.camera) {
          setSelectedDevices(prev => ({ ...prev, camera: cameras[0].deviceId }));
        }
      } catch (err) {
        console.error('Error getting devices:', err);
        setIsCameraOn(false);
        setIsMicOn(false);
      }
    };

    getDevices();
    navigator.mediaDevices.addEventListener('devicechange', getDevices);
    return () => {
      navigator.mediaDevices.removeEventListener('devicechange', getDevices);
    };
  }, []);

  // Start camera with selected device
  useEffect(() => {
    const getMedia = async () => {
      try {
        if (stream) {
          stream.getTracks().forEach(track => track.stop());
        }

        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: selectedDevices.camera 
            ? {
                deviceId: { exact: selectedDevices.camera },
                width: { ideal: 1280 },
                height: { ideal: 720 },
                frameRate: { ideal: 30 }
              }
            : {
                width: { ideal: 1280 },
                height: { ideal: 720 },
                frameRate: { ideal: 30 }
              },
          audio: selectedDevices.microphone
            ? {
                deviceId: { exact: selectedDevices.microphone },
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: true
              }
            : {
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: true
              }
        });

        setStream(mediaStream);
        
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }

        const videoTrack = mediaStream.getVideoTracks()[0];
        if (videoTrack) videoTrack.enabled = isCameraOn;

        const audioTrack = mediaStream.getAudioTracks()[0];
        if (audioTrack) audioTrack.enabled = isMicOn;

      } catch (error) {
        console.error('Error accessing media devices:', error);
        setIsCameraOn(false);
        setIsMicOn(false);
      }
    };

    getMedia();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [selectedDevices.camera, selectedDevices.microphone]);

  // Toggle mic/camera
  useEffect(() => {
    if (stream) {
      const videoTrack = stream.getVideoTracks()[0];
      if (videoTrack) videoTrack.enabled = isCameraOn;

      const audioTrack = stream.getAudioTracks()[0];
      if (audioTrack) audioTrack.enabled = isMicOn;
    }
  }, [isCameraOn, isMicOn, stream]);

  const handleDeviceChange = (type, deviceId) => {
    setSelectedDevices(prev => ({ ...prev, [type]: deviceId }));
  };

  const getDeviceLabel = (device) => {
    return device.label || `${device.kind} ${device.deviceId.slice(0, 5)}`;
  };

  const handleJoin = () => {
    if (isGuest && !name.trim()) {
      return;
    }
    onJoin({ 
      name: name.trim(), 
      cameraOn: isCameraOn, 
      micOn: isMicOn,
      stream: stream,
      devices: selectedDevices
    });
  };

  const bgColor = isDarkMode ? 'bg-gray-950' : 'bg-white';
  const textColor = isDarkMode ? 'text-gray-100' : 'text-gray-700';
  const borderColor = isDarkMode ? 'border-gray-700' : 'border-gray-300';
  const inputBg = isDarkMode ? 'bg-gray-800' : 'bg-white';
  const hoverBg = isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-50';
  console.log(bgColor, theme)

  return (
    <div className={`min-h-screen ${bgColor} flex flex-col`}>
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 192 192" className="w-10 h-10">
            <path fill="#00832d" d="M96,16c-8.84,0-16,7.16-16,16v32c0,8.84,7.16,16,16,16h64c8.84,0,16-7.16,16-16V32c0-8.84-7.16-16-16-16H96z"/>
            <path fill="#0066da" d="M160,80H96c-8.84,0-16,7.16-16,16v64c0,8.84,7.16,16,16,16h64c8.84,0,16-7.16,16-16V96C176,87.16,168.84,80,160,80z"/>
            <path fill="#e94235" d="M96,80H32c-8.84,0-16,7.16-16,16v64c0,8.84,7.16,16,16,16h64c8.84,0,16-7.16,16-16V96C112,87.16,104.84,80,96,80z"/>
            <path fill="#2684fc" d="M32,16C23.16,16,16,23.16,16,32v32c0,8.84,7.16,16,16,16h32V32C64,23.16,56.84,16,48,16H32z"/>
            <path fill="#00ac47" d="M128,64h32c8.84,0,16-7.16,16-16V32c0-8.84-7.16-16-16-16h-16C135.16,16,128,23.16,128,32V64z"/>
            <path fill="#00832d" d="M144,128v32c0,8.84,7.16,16,16,16h16c8.84,0,16-7.16,16-16v-48C192,103.16,184.84,96,176,96h-32V128z"/>
            <path fill="#ffba00" d="M48,128H16c-8.84,0-16,7.16-16,16v16c0,8.84,7.16,16,16,16h16c8.84,0,16-7.16,16-16v-32H48z"/>
          </svg>
          <span className={`text-2xl ${textColor} font-normal`}>Google Meet</span>
        </div>
        {isGuest ?? <button onClick={()=>router.push('/login')} className="text-blue-600 font-medium text-sm px-6 py-2 rounded hover:bg-blue-50">
          Sign in
        </button>}
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="flex gap-12 max-w-6xl w-full items-center">
          {/* Video Preview */}
          <div className="flex-1 relative">
            <div className="relative rounded-2xl overflow-hidden bg-gray-900 shadow-2xl" style={{ aspectRatio: '16/10' }}>
              {isCameraOn && stream ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover scale-x-[-1]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                  <div className="w-24 h-24 rounded-full bg-gray-600 flex items-center justify-center text-white text-3xl font-medium">
                    {(name || initialName || 'U').charAt(0).toUpperCase()}
                  </div>
                </div>
              )}
              
              {/* More Options Button */}
              <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-800 bg-opacity-50 hover:bg-opacity-70 flex items-center justify-center text-white">
                <MoreVertical size={20} />
              </button>

              {/* Control Buttons */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4">
                <button
                  onClick={() => setIsMicOn(!isMicOn)}
                  className={`w-14 h-14 rounded-full flex items-center justify-center text-white border-2 border-transparent hover:border-white transition-all ${
                    isMicOn ? 'bg-gray-800 bg-opacity-80 hover:bg-opacity-100' : 'bg-red-600 hover:bg-red-700'
                  }`}
                >
                  {isMicOn ? <Mic size={24} /> : <MicOff size={24} />}
                </button>
                <button
                  onClick={() => setIsCameraOn(!isCameraOn)}
                  className={`w-14 h-14 rounded-full flex items-center justify-center text-white border-2 border-transparent hover:border-white transition-all ${
                    isCameraOn ? 'bg-gray-800 bg-opacity-80 hover:bg-opacity-100' : 'bg-red-600 hover:bg-red-700'
                  }`}
                >
                  {isCameraOn ? <Video size={24} /> : <VideoOff size={24} />}
                </button>
                <button className="w-14 h-14 rounded-full bg-gray-800 bg-opacity-80 hover:bg-opacity-100 flex items-center justify-center text-white border-2 border-transparent hover:border-white transition-all">
                  <Settings size={24} />
                </button>
              </div>
            </div>

            {/* Device Selectors */}
            <div className="flex gap-4 mt-6 justify-center flex-wrap">
              <select 
                value={selectedDevices.microphone}
                onChange={(e) => handleDeviceChange('microphone', e.target.value)}
                className={`px-4 py-2 border ${borderColor} ${inputBg} ${textColor} rounded-lg text-sm ${hoverBg} cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[180px]`}
              >
                <option value="" disabled>🎤 Select Microphone</option>
                {devices.microphones.map((device) => (
                  <option key={device.deviceId} value={device.deviceId}>
                    🎤 {getDeviceLabel(device)}
                  </option>
                ))}
              </select>

              <select
                value={selectedDevices.speaker}
                onChange={(e) => handleDeviceChange('speaker', e.target.value)}
                className={`px-4 py-2 border ${borderColor} ${inputBg} ${textColor} rounded-lg text-sm ${hoverBg} cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[180px]`}
              >
                <option value="" disabled>🔊 Select Speaker</option>
                {devices.speakers.map((device) => (
                  <option key={device.deviceId} value={device.deviceId}>
                    🔊 {getDeviceLabel(device)}
                  </option>
                ))}
              </select>

              <select
                value={selectedDevices.camera}
                onChange={(e) => handleDeviceChange('camera', e.target.value)}
                className={`px-4 py-2 border ${borderColor} ${inputBg} ${textColor} rounded-lg text-sm ${hoverBg} cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[180px]`}
              >
                <option value="" disabled>📹 Select Camera</option>
                {devices.cameras.map((device) => (
                  <option key={device.deviceId} value={device.deviceId}>
                    📹 {getDeviceLabel(device)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Join Form */}
          <div className="w-96">
            {isGuest ? <h1 className={`text-3xl font-normal ${textColor} mb-2`}>What's your name?</h1> :
            <h1 className={`text-3xl font-normal ${textColor} mb-2`}>Ready to join ?</h1>}
            {meeting && (
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>
                Meeting: {meeting.title}
              </p>
            )}
            
            {isGuest && (
              <div className="mb-6">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  maxLength={60}
                  className={`w-full px-4 py-3 border ${borderColor} ${inputBg} ${textColor} rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                />
                <div className={`text-right text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} mt-1`}>
                  {name.length}/60
                </div>
              </div>
            )}

            <button
              onClick={handleJoin}
              disabled={isGuest && !name.trim()}
              className={`w-full py-3 rounded-full font-medium text-base mb-4 transition-all ${
                (isGuest && !name.trim())
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
              }`}
            >
              {isGuest ? 'Ask to join' : 'Join Meeting'}
            </button>

            <details className="group">
              <summary className="text-center text-blue-600 cursor-pointer text-sm py-2 flex items-center justify-center gap-1 hover:bg-blue-50 dark:hover:bg-gray-800 rounded">
                Other ways to join
                <svg className="w-4 h-4 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className={`mt-2 p-4 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Additional join options would appear here
              </div>
            </details>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className={`text-center py-6 text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        By joining, you agree to the{' '}
        <a href="#" className="text-blue-600 hover:underline">Terms of Service</a>
        {' '}and{' '}
        <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
        . System info will be sent to confirm you're not a bot.
      </footer>
    </div>
  );
}