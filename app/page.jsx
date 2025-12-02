"use client"
import React, { useState } from 'react';
import { Menu, HelpCircle, MessageSquare, Settings, Grid3x3, Video, Keyboard, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/theme-provider';
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuthContext } from "@/components/auth-provider"
import { apiClient } from "@/lib/api-client"
import { useToast } from "@/hooks/use-toast"
import { signOut } from '@/lib/auth';


export default function GoogleMeetClone() {


  const router = useRouter()
  const { user, profile } = useAuthContext()
  const { toast } = useToast()
  const [joinCode, setJoinCode] = useState("")
  const [creating, setCreating] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [meetingCode, setMeetingCode] = useState('');
  const { theme, toggleTheme } = useTheme();

  console.log("Current theme:", theme, user, profile);

  const handleNewMeeting = async () => {
    if (!user) {
      router.push("/login")
      return
    }

    setCreating(true)
    const { meetingId, error } = await apiClient.createMeeting(
      user.uid,
      user.displayName || profile?.name || "Anonymous",
    )
    setCreating(false)

    if (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error,
      })
    } else {
      router.push(`/meet/${meetingId}`)
    }
  }

  const handleJoinMeeting = (e) => {
    e.preventDefault()
    if (joinCode.trim()) {
      const meetingId = joinCode.includes("/meet/") ? joinCode.split("/meet/")[1] : joinCode.trim()
      router.push(`/meet/${meetingId}`)
    }
  }



  const slides = [
    {
      img: 'https://www.gstatic.com/meet/user_edu_safety_light_e04a2bbb449524ef7e49ea36d5f25b65.svg',
      title: "Get a link you can share",
      description: "Click New meeting to get a link you can send to people you want to meet with"
    },
    {
      img: 'https://www.gstatic.com/meet/user_edu_scheduling_light_b352efa017e4f8f1ffda43e847820322.svg',
      title: "Your meeting is safe",
      description: "No one can join a meeting unless invited or admitted by the host"
    },
    {
      img: 'https://www.gstatic.com/meet/user_edu_get_a_link_light_90698cd7b4ca04d3005c962a3756c42d.svg',
      title: "Easy screen sharing",
      description: "Share your screen with participants to make collaboration seamless"
    }
  ];

function formatDateTime() {
  // alert("h")
  const now = new Date();

  // Time
  let hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";

  // Convert to 12-hour format
  hours = hours % 12 || 12;

  const time = `${hours}:${minutes} ${ampm}`;

  // Date
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const day = days[now.getDay()];
  const month = months[now.getMonth()];
  const date = now.getDate();

  // Final format
  return `${time} • ${day}, ${month} ${date}`;
}


  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 ">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-full hover:bg-accent"
          >
            <Menu size={24} className="text-muted-foreground" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
              <Video className="text-white" size={24} />
            </div>
            <span className="text-xl text-foreground font-medium">Google Meet</span>
          </div>
        </div>


        <div className="flex items-center gap-2">
          <div className="text-lg font-light text-muted-foreground">
          {formatDateTime()}
          </div>
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-accent transition-colors"
          >
            {theme === 'dark' ? <Sun size={24} className="text-muted-foreground" /> : <Moon size={24} className="text-muted-foreground" />}
          </button>
          <button className="p-2 rounded-full hover:bg-accent">
            <HelpCircle size={24} className="text-muted-foreground" />
          </button>
          <button className="p-2 rounded-full hover:bg-accent">
            <MessageSquare size={24} className="text-muted-foreground" />
          </button>
          <button 
            onClick={() => setSettingsOpen(!settingsOpen)}
            className="p-2 rounded-full relative hover:bg-accent"
          >
            <Settings size={24} className="text-muted-foreground" />
          </button>
          <button className="p-2 rounded-full hover:bg-accent">
            <Grid3x3 size={24} className="text-muted-foreground" />
          </button>
          <button 
            onClick={() => setProfileOpen(!profileOpen)}
            className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-medium relative"
          >
            {user?.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
          </button>
        </div>
      </header>

      {/* Sidebar */}
      {sidebarOpen && (
        <div className="fixed left-0 top-16 w-64 h-full shadow-lg z-50 border-r bg-card border-border">
          <div className="p-4">
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 hover:bg-accent text-card-foreground">
                <Video size={20} className="text-muted-foreground" />
                <span>New meeting</span>
              </button>
              <button className="w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 hover:bg-accent text-card-foreground">
                <Keyboard size={20} className="text-muted-foreground" />
                <span>Join with a code</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Settings Dropdown */}
      {settingsOpen && (
        <div className="fixed right-20 top-16 w-64 shadow-lg rounded-lg z-50 border bg-popover border-border">
          <div className="p-4">
            <h3 className="font-medium mb-3 text-popover-foreground">Settings</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-3 py-2 rounded text-sm hover:bg-accent text-popover-foreground">
                Audio
              </button>
              <button className="w-full text-left px-3 py-2 rounded text-sm hover:bg-accent text-popover-foreground">
                Video
              </button>
              <button className="w-full text-left px-3 py-2 rounded text-sm hover:bg-accent text-popover-foreground">
                General
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Profile Dropdown */}
      {profileOpen && (
        <div className="fixed right-6 top-16 w-80 shadow-lg rounded-lg z-50 border bg-popover border-border">
          <div className="p-6 text-center">
            <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center text-white text-3xl font-medium mx-auto mb-3">
              {user?.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
            </div>
            <h3 className="font-medium text-lg text-popover-foreground">{user?.displayName}</h3>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
            <button className="mt-4 px-6 py-2 border border-border rounded-full hover:bg-accent text-sm text-popover-foreground">
              Manage your Google Account
            </button>
          </div>
         {user ? (<div className="border-t border-border p-2">
            <button onClick={()=>{router.push('/login') ; signOut()}} className="w-full text-left px-4 py-2 rounded text-sm hover:bg-accent text-popover-foreground">
              Sign out
            </button>
          </div>)
          :
          (<div className="border-t border-border p-2">
            <button onClick={()=>{router.push('/login')}} className="w-full text-left px-4 py-2 rounded text-sm hover:bg-accent text-popover-foreground">
              Sign In
            </button>
          </div>)}
        </div>
      )}

      {/* Overlay to close dropdowns */}
      {(sidebarOpen || settingsOpen || profileOpen) && (
        <div 
          className="fixed inset-0 z-40 bg-black/20"
          onClick={() => {
            setSidebarOpen(false);
            setSettingsOpen(false);
            setProfileOpen(false);
          }}
        />
      )}

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-6 pt-8">
        <h1 className="text-5xl font-normal text-center mb-4 text-foreground">
          Video calls and meetings for everyone
        </h1>
        <p className="text-center text-2xl font-normal px-8 mb-12 text-muted-foreground">
          Connect, collaborate, and celebrate from anywhere with Google Meet
        </p>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <button onClick={handleNewMeeting} className="bg-primary  hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-full flex items-center gap-2 shadow-md transition-colors">
            <Video size={20} />
             {creating ? "Creating..." : "New Meeting"}
          </button>
          <div className="flex items-center gap-2">
            {/* <div className="relative">
              <Keyboard className="absolute rounded-full left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Enter a code or link"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value)}
                className="pl-12 pr-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring w-80 bg-background text-foreground placeholder:text-muted-foreground"
              />
            </div> */}
            <form onSubmit={handleJoinMeeting} className="relative" >
              <Keyboard className="absolute rounded-full left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                placeholder="Enter meeting code"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value)}
                   className="pl-12 pr-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring w-80 bg-background text-foreground placeholder:text-muted-foreground"
              />
              <button type="submit" variant="outline">
                Join
              </button>
            </form>
            {/* <button 
              disabled={!meetingCode}
              className="px-6 py-3 rounded-lg text-primary hover:bg-accent disabled:text-muted-foreground disabled:hover:bg-transparent transition-colors"
            >
              Join
            </button> */}
          </div>
        </div>

        <hr className="mb-12 border-border" />

        {/* Slider Section */}
        <div className="relative mb-8">
          <div className="flex items-center justify-center">
            <button
              onClick={prevSlide}
              className="absolute left-0 p-3 rounded-full hover:bg-accent"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <div className="w-64 h-64 rounded-full flex items-center justify-center mb-8 bg-gradient-to-br from-primary/20 to-primary/30">
              <div className="relative">
                <img src={slides[currentSlide].img} alt="--" srcset="" />
                {/* <svg width="200" height="200" viewBox="0 0 200 200">
                  
                  <circle cx="60" cy="100" r="30" fill="#FDB91A" />
                  <rect x="50" y="120" width="20" height="40" fill="#FDB91A" rx="10" />
                  <rect x="30" y="140" width="60" height="20" fill="#F5F5F5" rx="10" />
                  
                  <circle cx="140" cy="100" r="30" fill="#34A853" />
                  <rect x="130" y="120" width="20" height="40" fill="#34A853" rx="10" />
                  <rect x="110" y="140" width="60" height="20" fill="#F5F5F5" rx="10" />
                  
                  <circle cx="100" cy="60" r="25" fill="#4285F4" />
                  <path d="M85 65 L115 65 M85 75 L115 75" stroke="white" strokeWidth="3" />
                </svg> */}
              </div>
            </div>

            <button
              onClick={nextSlide}
              className="absolute right-0 p-3 rounded-full hover:bg-accent"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

          <div className="text-center">
            <h2 className="text-xl font-normal mb-2 text-foreground">
              {slides[currentSlide].title}
            </h2>
            <p className="text-muted-foreground">
              {slides[currentSlide].description}
            </p>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Footer Link */}
        <div className="text-center pb-8">
          <a href="#" className="hover:underline text-sm text-primary">
            Learn more about Google Meet
          </a>
        </div>
      </main>
    </div>
  );
}


// "use client"

// import { useState } from "react"
// import { useRouter } from "next/navigation"
// import Link from "next/link"
// import { Navbar } from "@/components/navbar"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Video, Users, Shield, Zap, MessageSquare, MonitorPlay } from "lucide-react"
// import { useAuthContext } from "@/components/auth-provider"
// import { apiClient } from "@/lib/api-client"
// import { useToast } from "@/hooks/use-toast"

// export default function HomePage() {
//   const router = useRouter()
//   const { user, profile } = useAuthContext()
//   const { toast } = useToast()
//   const [joinCode, setJoinCode] = useState("")
//   const [creating, setCreating] = useState(false)

//   const handleNewMeeting = async () => {
//     if (!user) {
//       router.push("/login")
//       return
//     }

//     setCreating(true)
//     const { meetingId, error } = await apiClient.createMeeting(
//       user.uid,
//       user.displayName || profile?.name || "Anonymous",
//     )
//     setCreating(false)

//     if (error) {
//       toast({
//         variant: "destructive",
//         title: "Error",
//         description: error,
//       })
//     } else {
//       router.push(`/meet/${meetingId}`)
//     }
//   }

//   const handleJoinMeeting = (e) => {
//     e.preventDefault()
//     if (joinCode.trim()) {
//       const meetingId = joinCode.includes("/meet/") ? joinCode.split("/meet/")[1] : joinCode.trim()
//       router.push(`/meet/${meetingId}`)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-background">
//       <Navbar />

//       {/* Hero Section */}
//       <section className="container mx-auto px-4 py-20">
//         <div className="max-w-4xl mx-auto text-center">
//           <h1 className="text-5xl font-bold tracking-tight mb-6 text-balance bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
//             Premium Video Conferencing Made Simple
//           </h1>
//           <p className="text-xl text-muted-foreground mb-12 text-balance">
//             Connect with anyone, anywhere. High-quality video meetings with advanced features for teams of all sizes.
//           </p>

//           <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
//             <Button size="lg" onClick={handleNewMeeting} disabled={creating} className="w-full sm:w-auto">
//               <Video className="mr-2 h-5 w-5" />
//               {creating ? "Creating..." : "New Meeting"}
//             </Button>

//             <div className="flex items-center gap-2 text-muted-foreground">
//               <div className="h-px w-8 bg-border" />
//               <span className="text-sm">or</span>
//               <div className="h-px w-8 bg-border" />
//             </div>

//             <form onSubmit={handleJoinMeeting} className="flex gap-2 w-full sm:w-auto">
//               <Input
//                 placeholder="Enter meeting code"
//                 value={joinCode}
//                 onChange={(e) => setJoinCode(e.target.value)}
//                 className="w-full sm:w-64"
//               />
//               <Button type="submit" variant="outline">
//                 Join
//               </Button>
//             </form>
//           </div>

//           {!user && (
//             <p className="text-sm text-muted-foreground">
//               <Link href="/login" className="text-primary hover:underline">
//                 Sign in
//               </Link>{" "}
//               to start a meeting or join as a guest
//             </p>
//           )}
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="container mx-auto px-4 py-20 bg-muted/30">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-3xl font-bold text-center mb-12">Everything You Need</h2>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//             <Card className="border-primary/20 hover:border-primary/40 transition-colors">
//               <CardHeader>
//                 <Video className="h-10 w-10 text-primary mb-2" />
//                 <CardTitle>HD Video & Audio</CardTitle>
//                 <CardDescription>
//                   Crystal-clear video quality and noise-canceling audio for professional meetings
//                 </CardDescription>
//               </CardHeader>
//             </Card>

//             <Card className="border-primary/20 hover:border-primary/40 transition-colors">
//               <CardHeader>
//                 <Users className="h-10 w-10 text-primary mb-2" />
//                 <CardTitle>Waiting Room</CardTitle>
//                 <CardDescription>Control who joins with host approval and waiting room management</CardDescription>
//               </CardHeader>
//             </Card>

//             <Card className="border-primary/20 hover:border-primary/40 transition-colors">
//               <CardHeader>
//                 <MonitorPlay className="h-10 w-10 text-primary mb-2" />
//                 <CardTitle>Screen Sharing</CardTitle>
//                 <CardDescription>Share your screen for presentations, demos, and collaboration</CardDescription>
//               </CardHeader>
//             </Card>

//             <Card className="border-primary/20 hover:border-primary/40 transition-colors">
//               <CardHeader>
//                 <MessageSquare className="h-10 w-10 text-primary mb-2" />
//                 <CardTitle>Real-time Chat</CardTitle>
//                 <CardDescription>Send messages and share links with all participants instantly</CardDescription>
//               </CardHeader>
//             </Card>

//             <Card className="border-primary/20 hover:border-primary/40 transition-colors">
//               <CardHeader>
//                 <Shield className="h-10 w-10 text-primary mb-2" />
//                 <CardTitle>Secure & Private</CardTitle>
//                 <CardDescription>Enterprise-grade security with end-to-end encryption</CardDescription>
//               </CardHeader>
//             </Card>

//             <Card className="border-primary/20 hover:border-primary/40 transition-colors">
//               <CardHeader>
//                 <Zap className="h-10 w-10 text-primary mb-2" />
//                 <CardTitle>Lightning Fast</CardTitle>
//                 <CardDescription>Low latency connections powered by WebRTC technology</CardDescription>
//               </CardHeader>
//             </Card>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="container mx-auto px-4 py-20">
//         <div className="max-w-3xl mx-auto text-center">
//           <h2 className="text-3xl font-bold mb-6">Ready to get started?</h2>
//           <p className="text-xl text-muted-foreground mb-8">
//             Create your first meeting in seconds. No downloads required.
//           </p>
//           <Button size="lg" onClick={handleNewMeeting} disabled={creating}>
//             <Video className="mr-2 h-5 w-5" />
//             Start a Meeting
//           </Button>
//         </div>
//       </section>
//     </div>
//   )
// }
