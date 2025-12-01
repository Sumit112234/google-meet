"use client"

import React, { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
  setTheme: () => {},
})

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState('light')
  const [mounted, setMounted] = useState(false)

  // Load theme from localStorage on mount
  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem('theme') || 'light'
    setThemeState(savedTheme)
    document.documentElement.classList.toggle('dark', savedTheme === 'dark')
  }, [])

  const setTheme = (newTheme) => {
    setThemeState(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
  }

  // Prevent flash of unstyled content
  if (!mounted) {
    return <>{children}</>
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

// "use client"

// import { createContext, useContext, useEffect, useState } from "react"

// const ThemeContext = createContext({
//   theme: "dark",
//   toggleTheme: () => {},
// })

// export function ThemeProvider({ children }) {
//   const [theme, setTheme] = useState("dark")
//   const [mounted, setMounted] = useState(false)

//   useEffect(() => {
//     setMounted(true)
//     const savedTheme = localStorage.getItem("theme") || "dark"
//     setTheme(savedTheme)
//     document.documentElement.classList.toggle("dark", savedTheme === "dark")
//   }, [])

//   const toggleTheme = () => {
//     const newTheme = theme === "dark" ? "light" : "dark"
//     setTheme(newTheme)
//     localStorage.setItem("theme", newTheme)
//     document.documentElement.classList.toggle("dark", newTheme === "dark")
//   }

//   if (!mounted) {
//     return <>{children}</>
//   }

//   return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
// }

// export function useTheme() {
//   const context = useContext(ThemeContext)
//   if (!context) {
//     throw new Error("useTheme must be used within ThemeProvider")
//   }
//   return context
// }
