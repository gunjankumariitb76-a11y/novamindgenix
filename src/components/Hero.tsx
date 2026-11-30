'use client'

import { useState, useEffect } from 'react'
import { Shield, Zap, EyeOff, Download, ArrowRight } from 'lucide-react'
import Link from 'next/link'

function ChatScreenContent() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 p-4 rounded-xl bg-primary-500/10 border border-primary-500/20">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </div>
        <div>
          <p className="font-semibold text-white">Nova</p>
          <p className="text-xs text-green-400">Online • Gemma 2B ready</p>
        </div>
      </div>
      <div className="space-y-4 px-4">
        <div className="flex justify-start">
          <div className="max-w-[75%] rounded-2xl bg-primary-600 px-4 py-3">
            <p className="text-white text-sm">Hi! I'm Nova. I can help with homework, coding, science questions, and more. What would you like to learn today?</p>
          </div>
        </div>
        <div className="flex justify-end">
          <div className="max-w-[75%] rounded-2xl bg-dark-800 px-4 py-3">
            <p className="text-white text-sm">Can you help me with my math homework?</p>
          </div>
        </div>
        <div className="flex justify-start">
          <div className="max-w-[75%] rounded-2xl bg-primary-600 px-4 py-3">
            <p className="text-white text-sm">Of course! What kind of math problem are you working on?</p>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 px-4 pt-2">
        <input
          type="text"
          placeholder="Message Nova..."
          className="flex-1 bg-dark-800 border border-dark-700 rounded-full px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
          readOnly
        />
        <button className="p-2 rounded-full bg-primary-600 text-white hover:bg-primary-700 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-18 9-18 9 18h3a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h3.5" />
          </svg>
        </button>
      </div>
    </div>
  )
}

function BrowserScreenContent() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2 p-4 mb-4">
        <div className="flex-1 rounded-lg bg-dark-800 px-3 py-2 flex items-center gap-2">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span className="text-xs text-white/60">Search safely or type URL</span>
        </div>
        <span className="text-green-400 text-xs font-medium">🛡 Safe</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {['Khan Academy', 'Code.org', 'NASA Kids', 'Scratch'].map((site) => (
          <div key={site} className="rounded-lg bg-dark-800 p-3 text-center hover:bg-dark-700 transition-colors cursor-pointer">
            <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <p className="text-xs text-white truncate">{site}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function RoboticsScreenContent() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-4 mb-4">
        <span className="font-medium text-white">Robot Fleet</span>
        <span className="text-xs text-green-400 flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span>3 Online</span>
        </span>
      </div>
      <div className="space-y-2 flex-1 overflow-y-auto">
        {['ARM-001', 'ESP32-Bot', 'RPi-Rover'].map((bot) => (
          <div key={bot} className="flex items-center justify-between rounded-lg bg-dark-800 p-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.429 15.429a12.062 12.062 0 00-1.414-1.414l-4-4a12.062 12.062 0 00-1.414 0l-4 4a12.062 12.062 0 001.414 1.414l4 4a12.062 12.062 0 001.414 1.414l4-4a12.062 12.062 0 000-1.414z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-white">{bot}</p>
                <p className="text-xs text-green-400">Online • Battery: 87%</p>
              </div>
            </div>
            <span className="text-xs text-green-400">● Connected</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const phoneScreens = [
  {
    id: 'chat',
    title: 'Chat with Nova',
    bg: 'bg-gradient-to-br from-primary-500/10 to-primary-500/5',
    content: <ChatScreenContent />,
  },
  {
    id: 'browser',
    title: 'Safe Browser',
    bg: 'bg-gradient-to-br from-blue-500/10 to-blue-500/5',
    content: <BrowserScreenContent />,
  },
  {
    id: 'robotics',
    title: 'Robotics Fleet',
    bg: 'bg-gradient-to-br from-orange-500/10 to-orange-500/5',
    content: <RoboticsScreenContent />,
  },
]

const featureBadges = [
  {
    icon: 'shield',
    label: 'Offline',
    desc: 'Works without internet',
    color: 'bg-green-500/20 text-green-400',
  },
  {
    icon: 'zap',
    label: 'Instant',
    desc: 'Sub-second latency',
    color: 'bg-yellow-500/20 text-yellow-400',
  },
  {
    icon: 'eye-off',
    label: 'Private',
    desc: 'Zero tracking',
    color: 'bg-purple-500/20 text-purple-400',
  },
]

const floatingBadges = [
  { icon: 'shield', label: 'Offline', desc: 'Works without internet', color: 'bg-green-500/20 text-green-400' },
  { icon: 'zap', label: 'Instant', desc: 'Sub-second latency', color: 'bg-yellow-500/20 text-yellow-400' },
  { icon: 'eye-off', label: 'Private', desc: 'Zero tracking', color: 'bg-purple-500/20 text-purple-400' },
]

export function Hero() {
  const [activeScreen, setActiveScreen] = useState(0)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveScreen((prev) => (prev + 1) % 3)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const screens = [
    { icon: '💬', label: 'AI Chat', color: 'bg-primary-500/20' },
    { icon: '🛡', label: 'Safe Browser', color: 'bg-blue-500/20' },
    { icon: '🤖', label: 'Robotics', color: 'bg-orange-500/20' },
  ]

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-16">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary-500/5 to-transparent rounded-full blur-3xl" />
        
        {/* Floating particles */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary-500/20 rounded-full animate-pulse-slow"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-4 py-1.5 mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
            </span>
            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
              NVIDIA Inception Program Candidate
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="mb-6 text-4xl sm:text-5xl lg:text-7xl font-display font-bold tracking-tight text-balance">
            <span className="block text-dark-900 dark:text-white">
              Your Child's Safe
            </span>
            <span className="block gradient-text">
              AI Companion
            </span>
          </h1>

          <p className="mx-auto mb-10 max-w-3xl text-lg sm:text-xl text-dark-600 dark:text-dark-300 text-balance">
            The complete child safety platform: AI chat, voice calls, safe browsing, screen time tracking, robotics control, and parental controls. 
            <span className="font-semibold text-primary-600 dark:text-primary-400"> Zero ads. Zero tracking. 100% privacy.</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="#download"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-primary-500/25 hover:bg-primary-700 hover:shadow-primary-500/40 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-dark-950"
            >
              <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              <span>Download APK</span>
            </Link>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-dark-200 dark:border-dark-700 px-8 py-4 text-lg font-semibold text-dark-700 dark:text-dark-200 hover:bg-gray-50 dark:hover:bg-dark-800 transition-colors"
            >
              Explore Features
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-dark-500 dark:text-dark-400">
            <div className="flex items-center gap-1.5">
              <span className="text-primary-500">✓</span>
              <span>Zero Ads</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-primary-500">✓</span>
              <span>No Tracking</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-primary-500">✓</span>
              <span>Offline AI</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-primary-500">✓</span>
              <span>GDPR Compliant</span>
            </div>
          </div>
        </div>

        {/* Phone Mockup / App Preview */}
        <div className="relative mt-16 animate-slide-up">
          <div className="relative mx-auto max-w-sm">
            {/* Phone Frame */}
            <div className="relative rounded-[40px] bg-gradient-to-b from-dark-900 to-dark-950 p-1.5 shadow-2xl shadow-black/50">
              <div className="rounded-[36px] bg-dark-950 overflow-hidden border border-dark-700">
                {/* Screen Content */}
                <div className="h-[600px] p-4 overflow-hidden">
                  {/* Status Bar */}
                  <div className="flex items-center justify-between text-xs text-white/70 mb-4">
                    <span>9:41</span>
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-3 bg-green-400 rounded" />
                      <span className="w-4 h-4 rounded-full bg-green-400" />
                    </div>
                  </div>

                  {/* App Preview Carousel */}
                  <div className="h-[500px] relative">
                    {phoneScreens.map((screen, index) => (
                      <div
                        key={screen.id}
                        className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                          activeScreen === index ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
                        }`}
                      >
                        <div className="h-full">{screen.content}</div>
                      </div>
                    ))}
                  </div>

                  {/* Screen Indicators */}
                  <div className="flex items-center justify-center gap-2 mt-4">
                    {phoneScreens.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveScreen(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          activeScreen === index ? 'bg-primary-500' : 'bg-dark-500/50 hover:bg-primary-500/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Phone Shadow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-black/30 blur-2xl -translate-y-2" />
          </div>

          {/* Floating Feature Badges */}
          <div className="absolute -top-4 -right-4 hidden lg:block animate-fade-in">
            <div className="flex flex-col gap-2">
              {floatingBadges.map((badge, index) => (
                <div key={index} className="glass px-4 py-3 rounded-xl shadow-xl border border-white/10">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${badge.color}`}>
                      <span className="w-5 h-5">★</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{badge.label}</p>
                      <p className="text-xs text-gray-400">{badge.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}