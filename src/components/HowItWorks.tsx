'use client'

import { motion } from 'framer-motion'
import { 
  Download, 
  Settings, 
  BarChart3, 
  CheckCircle, 
  ArrowRight,
  Smartphone,
  Shield,
  Bot,
} from 'lucide-react'

const SettingsIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.92-1.756 3.367 0l1.343 3.114a2 2 0 01.51 1.31l3.077.574c1.219.226 2.129 1.384 2.129 2.623v2.66c0 1.112-.777 2.045-1.826 2.243l-1.603.841c-.79.414-1.298 1.359-.933 2.23l.919 3.021c.353 1.149-.779 2.144-1.825 2.144H4.815c-1.055 0-2.107-.996-1.826-2.143l.92-3.022c.353-.861.145-1.809-.934-2.23l-1.603-.841c-1.05-.198-1.827-1.131-1.826-2.243V7.558c0-1.112.777-2.045 1.826-2.243l1.603-.842c.79-.414 1.298-1.359.933-2.23l-.92-3.021c-.353-1.149.779-2.144 1.825 2.144h4.784c1.055 0 2.107.996 1.826 2.142l-.919 3.021c-.353 1.149.779-2.144 1.825 2.144h.001M12 18h.01M8 12h.01M16 12h.01M12 6.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7z" />
  </svg>
)

const steps = [
  {
    number: '01',
    title: 'Download & Setup',
    description: 'Install the APK, grant necessary permissions, and create your child\'s profile in minutes.',
    icon: <Smartphone className="w-8 h-8 text-white" />,
    color: 'from-primary-500 to-primary-400',
    details: [
      'Download APK from our website or GitHub',
      'Grant usage stats & notification permissions',
      'Create child profile (name, age, interests)',
      'Set up parental PIN for settings protection',
    ],
  },
  {
    number: '02',
    title: 'Configure & Customize',
    description: 'Set screen time limits, enable safe browser, choose AI agents, and configure parental controls.',
    icon: <SettingsIcon />,
    color: 'from-purple-500 to-purple-600',
    details: [
      'Set daily screen time limits per app/category',
      'Enable Safe Browser with SafeSearch',
      'Choose AI agents (Homework, Coding, Science)',
      'Add educational sites to whitelist',
      'Configure robotics device connections',
    ],
  },
  {
    number: '03',
    title: 'Monitor & Guide',
    description: 'View real-time analytics, receive alerts, adjust settings, and chat with Nova alongside your child.',
    icon: <BarChart3 className="w-8 h-8 text-white" />,
    color: 'from-orange-500 to-red-500',
    details: [
      'View daily/weekly screen time reports',
      'Track app usage & social media scrolls',
      'Review chat history with Nova',
      'Adjust limits remotely from parent app',
      'Receive weekly email reports',
    ],
  },
]

function Step({ step, index, totalSteps }: { step: typeof steps[0]; index: number; totalSteps: number }) {
  return (
    <div key={step.number} className="relative flex-1">
      {/* Step Card */}
      <div className="relative">
        {/* Number Badge */}
        <div className="absolute -left-16 lg:-left-20 top-0 flex items-center justify-center">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl font-display font-bold text-white ${step.color}`}>
            {step.number}
          </div>
          {/* Connecting Dot */}
          {index < totalSteps - 1 && (
            <div className="absolute left-1/2 top-[60px] bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-primary-400 -translate-x-1/2" />
          )}
        </div>

        <div className="ml-16 lg:ml-24">
          {/* Icon */}
          <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${step.color}`}>
            {step.icon}
          </div>
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-2">
              <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${step.color} text-white`}>
                Step {step.number}
              </span>
              <h3 className="text-xl font-bold text-white">{step.title}</h3>
            </div>
            <p className="text-dark-400 dark:text-dark-400 mb-6">{step.description}</p>
            <ul className="space-y-3">
              {step.details.map((detail, detailIndex) => (
                <li key={detailIndex} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-500/20 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-primary-500" />
                  </div>
                  <p className="text-dark-400 dark:text-dark-400 text-sm">{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-4 py-1.5 mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
            </span>
            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
              HOW IT WORKS
            </span>
          </div>
          <h2 className="mb-4 text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-balance">
            Get Started in <span className="gradient-text">3 Simple Steps</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-dark-600 dark:text-dark-300 text-balance">
            From download to daily use in minutes. No complex setup, no technical knowledge required.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-primary-400 -translate-x-1/2" />

          <div className="relative flex flex-col lg:flex-row gap-12">
            {steps.map((step, index) => (
              <Step key={step.number} step={step} index={index} totalSteps={steps.length} />
            ))}
            {/* Connecting Line (Mobile) */}
            <div className="hidden lg:absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-primary-400 -translate-x-1/2" />
          </div>
        </div>
      </div>
    </section>
  )
}