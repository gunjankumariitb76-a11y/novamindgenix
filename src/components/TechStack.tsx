'use client'

import { motion } from 'framer-motion'
import { 
  Bot, 
  Smartphone, 
  Server, 
  Cpu, 
  Shield, 
  Cloud,
  Cpu as CpuIcon,
  Github,
  Cloud as CloudIcon,
} from 'lucide-react'

const techCategories = [
  {
    category: 'AI/ML',
    icon: Bot,
    color: 'from-primary-500 to-primary-400',
    technologies: [
      { name: 'MediaPipe', desc: 'On-device ML inference' },
      { name: 'Gemma 2B', desc: 'Offline LLM (1.4B params)' },
      { name: 'Cloudflare Workers AI', desc: 'Serverless AI inference' },
      { name: 'Llama.cpp', desc: 'Local LLM inference engine' },
      { name: 'ONNX Runtime', desc: 'Cross-platform ML inference' },
    ],
  },
  {
    category: 'Mobile',
    icon: Smartphone,
    color: 'from-blue-500 to-blue-500',
    technologies: [
      { name: 'Kotlin', desc: 'Modern Android development' },
      { name: 'Jetpack Compose', desc: 'Declarative UI toolkit' },
      { name: 'MediaPipe Tasks GenAI', desc: 'On-device GenAI inference' },
      { name: 'Kotlinx Coroutines', desc: 'Async programming' },
      { name: 'Kotlin Flow', desc: 'Reactive streams' },
    ],
  },
  {
    category: 'Backend',
    icon: Server,
    color: 'from-purple-500 to-purple-600',
    technologies: [
      { name: 'Cloudflare Workers AI', desc: 'Serverless AI inference at edge' },
      { name: 'Cloudflare D1', desc: 'Serverless SQLite database' },
      { name: 'Cloudflare KV', desc: 'Global key-value storage' },
      { name: 'Cloudflare R2', desc: 'Object storage' },
      { name: 'Workers AI Models', desc: 'Llama, Gemma, CodeLlama' },
    ],
  },
  {
    category: 'Robotics',
    icon: Cpu,
    color: 'from-orange-500 to-red-500',
    technologies: [
      { name: 'ROS 2', desc: 'Robot Operating System 2' },
      { name: 'Arduino CLI', desc: 'Arduino development toolchain' },
      { name: 'ESP-IDF', desc: 'Espressif IoT Development' },
      { name: 'Micro-ROS', desc: 'Microcontroller ROS 2' },
      { name: 'Micro-XRCE-DDS', desc: 'DDS for microcontrollers' },
    ],
  },
  {
    category: 'Safety',
    icon: Shield,
    color: 'from-red-500 to-red-600',
    technologies: [
      { name: 'Custom ML Filter', desc: 'On-device content classification' },
      { name: 'SafeSearch Enforcement', desc: 'Google/Bing SafeSearch API' },
      { name: 'Content Classification', desc: 'ML-based content categorization' },
      { name: 'URL Reputation', desc: 'Real-time URL reputation checks' },
      { name: 'Parental Controls API', desc: 'Granular control APIs' },
    ],
  },
  {
    category: 'Infrastructure',
    icon: Cloud,
    color: 'from-gray-500 to-gray-600',
    technologies: [
      { name: 'Vercel', desc: 'Frontend deployment & edge' },
      { name: 'Cloudflare Pages', desc: 'Static site hosting' },
      { name: 'GitHub Actions', desc: 'CI/CD pipelines' },
      { name: 'Cloudflare Pages', desc: 'Edge deployment' },
      { name: 'Wrangler CLI', desc: 'Workers deployment tool' },
    ],
  },
]

const techIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Bot: require('lucide-react').Bot,
  Smartphone: require('lucide-react').Smartphone,
  Server: require('lucide-react').Server,
  Cpu: require('lucide-react').Cpu,
  Shield: require('lucide-react').Shield,
  Cloud: require('lucide-react').Cloud,
}

export function TechStack() {
  return (
    <section id="tech-stack" className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-dark-50/50 dark:bg-dark-950/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-4 py-1.5 mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
            </span>
            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
              BUILT DIFFERENT
            </span>
          </div>
          <h2 className="mb-4 text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-balance">
            Built <span className="gradient-text">Different</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-dark-600 dark:text-dark-300 text-balance">
            Cutting-edge technologies powering the next generation of child-safe AI and robotics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techCategories.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="group relative">
                <div className={`glass rounded-2xl p-6 sm:p-8 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_${category.color.split(' ')[0].replace('from-', '').replace('to-', '')}] border border-white/10 dark:border-dark-800/50 hover:border-primary-500/30`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${category.color}`}>
                      <category.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{category.category}</h3>
                  </div>
                  <ul className="space-y-3">
                    {category.technologies.map((tech, techIndex) => (
                      <li key={tech.name} className="group flex items-center gap-3 p-3 rounded-xl bg-white/5 dark:bg-dark-900/50 transition-all duration-300 hover:bg-white/10 dark:hover:bg-dark-800/50">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary-500/10 group-hover:bg-primary-500/20 transition-colors">
                          <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-medium text-white group-hover:text-primary-400 transition-colors">{tech.name}</p>
                          <p className="text-xs text-dark-400 dark:text-dark-500">{tech.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}