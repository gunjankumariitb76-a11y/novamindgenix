'use client'

import { motion } from 'framer-motion'
import { 
  MessageSquare, 
  Mic, 
  Shield, 
  Activity, 
  Bot, 
  Cpu, 
  Lock,
  Sparkles,
  Code,
  Brain,
  Smartphone,
  Lock as LockIcon
} from 'lucide-react'

const features = [
  {
    id: 'ai-chat',
    title: 'AI Chat with Nova',
    description: 'Chat with Nova about homework, coding, science, creative writing, or just casual conversation. Supports 50+ languages.',
    icon: MessageSquare,
    tag: 'AI Powered',
    tier: 'free',
    gradient: 'from-primary-500 to-primary-400',
    highlight: 'Free',
  },
  {
    id: 'voice-calls',
    title: 'Voice Calls with Nova',
    description: 'Have natural voice conversations with Nova. Real-time speech recognition and synthesis in 50+ languages.',
    icon: Mic,
    tag: 'AI Powered',
    tier: 'premium',
    gradient: 'from-purple-500 to-purple-600',
    highlight: 'Premium',
  },
  {
    id: 'safe-browser',
    title: 'Safe Browser',
    description: 'AI-powered content filtering, SafeSearch enforcement, custom whitelist/blacklist, and educational site prioritization.',
    icon: Shield,
    tag: 'Safety First',
    tier: 'free',
    gradient: 'from-blue-500 to-blue-600',
    highlight: 'Free',
  },
  {
    id: 'screen-time',
    title: 'Screen Time Analytics',
    description: 'Track app usage, social media scroll counts, daily/weekly reports, and set healthy limits with parental controls.',
    icon: Activity,
    tag: 'Safety First',
    tier: 'free',
    gradient: 'from-orange-500 to-orange-600',
    highlight: 'Free',
  },
  {
    id: 'ai-agents',
    title: 'Specialized AI Agents',
    description: 'Specialized agents: Homework Helper, Coding Mentor, Science Explorer, Language Tutor, Creative Writer, Project Planner.',
    icon: Sparkles,
    tag: 'AI Powered',
    tier: 'premium',
    gradient: 'from-purple-500 to-pink-500',
    highlight: 'Premium',
  },
  {
    id: 'robotics',
    title: 'Robotics & IoT Control',
    description: 'Control Arduino, ESP32, Raspberry Pi, Home Assistant. Write firmware, monitor sensors, automate your home.',
    icon: Cpu,
    tag: 'Hardware Ready',
    tier: 'premium',
    gradient: 'from-orange-500 to-red-500',
    highlight: 'Premium',
  },
  {
    id: 'parental-controls',
    title: 'Parental Controls',
    description: 'Screen time limits, content filtering, activity reports, PIN protection, location tracking, and app blocking.',
    icon: LockIcon,
    tag: 'Safety First',
    tier: 'free',
    gradient: 'from-red-500 to-red-600',
    highlight: 'Free',
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-4 py-1.5 mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
            </span>
            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
              CORE FEATURES
            </span>
          </div>
          <h2 className="mb-4 text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-balance">
            Everything Your Child Needs
            <br />
            <span className="gradient-text">In One App</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg sm:text-xl text-dark-600 dark:text-dark-300 text-balance">
            Seven powerful features in one app. Free tier includes core safety features. 
            Premium unlocks AI agents, robotics, voice calls, and offline AI.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>

        {/* Tier Legend */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-sm text-dark-500 dark:text-dark-400">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-gray-300 dark:bg-dark-600" />
            <span className="text-dark-500 dark:text-dark-400">Free Forever</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-gradient-to-r from-primary-500 to-primary-400" />
            <span className="text-primary-600 dark:text-primary-400 font-medium">Premium</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const isPremium = feature.tier === 'premium'
  const shadowColor = isPremium ? 'rgba(0,230,118,0.3)' : 'rgba(0,230,118,0.15)'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative group">
        <div className={`glass rounded-2xl p-6 sm:p-8 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_${shadowColor}] border border-white/10 dark:border-dark-800/50 hover:border-primary-500/30`}>
          {/* Tier Badge */}
          <div className="flex items-center justify-between mb-6">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
              feature.tier === 'premium' 
                ? 'bg-gradient-to-r from-primary-500 to-primary-400 text-white' 
                : 'bg-dark-200 dark:bg-dark-700 text-dark-600 dark:text-dark-300'
            }`}>
              {feature.highlight}
            </span>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${feature.gradient} group-hover:scale-110 transition-transform duration-300`}>
              <feature.icon className="w-6 h-6 text-white" />
            </div>
          </div>

          <h3 className="mb-3 text-xl font-bold text-white group-hover:text-primary-400 transition-colors">
            {feature.title}
          </h3>
          <p className="text-dark-400 dark:text-dark-400 leading-relaxed mb-6">
            {feature.description}
          </p>

          {/* Feature Tags */}
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary-500/10 text-primary-400 border border-primary-500/20">
              {feature.tier === 'free' ? 'Free' : 'Premium'}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary-500/10 text-primary-400 border border-primary-500/20">
              {feature.tag}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}