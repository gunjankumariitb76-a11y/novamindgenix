'use client'

import { motion } from 'framer-motion'
import { Check, Crown, Users, Zap, Shield, Brain, Cpu, Globe, Lock, Star, ChevronDown } from 'lucide-react'

const pricingTiers = [
  {
    name: 'Free',
    price: { monthly: 0, yearly: 0, lifetime: 0 },
    description: 'Perfect for getting started with core safety features',
    tier: 'free',
    features: [
      { name: '20 AI messages per day', included: true },
      { name: 'Online AI models (Nova, Qwen, DeepSeek)', included: true },
      { name: 'Basic models (Nova, Qwen Coder, DeepSeek)', included: true },
      { name: 'Safe Browser with content filtering', included: true },
      { name: 'Screen time tracking & reports', included: true },
      { name: 'Safe Browser with SafeSearch', included: true },
      { name: 'Parental PIN protection', included: true },
      { name: 'Basic screen time reports', included: true },
      { name: 'Offline AI (Gemma 2B)', included: false },
      { name: 'AI Agents (Homework, Coding, Science)', included: false },
      { name: 'Robotics & IoT control', included: false },
      { name: 'Voice calls with Nova', included: false },
      { name: 'Priority support', included: false },
      { name: 'Family sharing (up to 5 accounts)', included: false },
      { name: 'Early access to new features', included: false },
      { name: 'Priority email support', included: false },
    ],
    cta: 'Start Free',
    ctaVariant: 'outline',
    popular: false,
    badge: null,
  },
  {
    name: 'Premium',
    price: { monthly: 199, yearly: 1999, lifetime: 4999 },
    description: 'Unlock the full power of NovaMind Genix',
    tier: 'premium',
    features: [
      { name: 'Unlimited AI messages', included: true },
      { name: 'All AI models (Nova, Qwen Coder, DeepSeek R1)', included: true },
      { name: 'Offline AI (Gemma 2B on-device)', included: true },
      { name: 'All AI Agents (Homework, Coding, Science, Creative)', included: true },
      { name: 'Robotics & IoT control (Arduino, ESP32, Home Assistant)', included: true },
      { name: 'Voice calls with Nova', included: true },
      { name: 'Safe Browser with content filtering', included: true },
      { name: 'Screen time tracking & advanced reports', included: true },
      { name: 'Parental PIN protection', included: true },
      { name: 'Advanced analytics & reports', included: true },
      { name: 'Priority email support', included: true },
      { name: 'Early access to new features', included: true },
      { name: 'Family sharing (up to 5 accounts)', included: false },
      { name: 'Lifetime updates', included: false },
      { name: 'Priority email support', included: true },
    ],
    cta: 'Start Free Trial',
    ctaVariant: 'primary',
    popular: true,
    badge: 'Most Popular',
  },
  {
    name: 'Lifetime',
    price: { monthly: 0, yearly: 0, lifetime: 4999 },
    description: 'One-time payment, lifetime access forever',
    tier: 'lifetime',
    features: [
      { name: 'Everything in Premium', included: true },
      { name: 'Family sharing (up to 5 accounts)', included: true },
      { name: 'Lifetime updates & new features', included: true },
      { name: 'Priority email & chat support', included: true },
      { name: 'Early beta access to all features', included: true },
      { name: 'Custom AI agent creation', included: true },
      { name: 'API access for developers', included: true },
      { name: 'White-label options for schools', included: true },
      { name: 'Dedicated success manager', included: true },
      { name: 'Lifetime updates guaranteed', included: true },
      { name: 'All future AI models included', included: true },
      { name: 'Priority feature requests', included: true },
      { name: 'Custom integrations support', included: true },
      { name: 'Offline-first architecture', included: true },
      { name: 'Lifetime Cloudflare Workers AI credits', included: true },
    ],
    cta: 'Get Lifetime Access',
    ctaVariant: 'primary',
    popular: false,
    badge: 'Best Value',
  },
]

const featureIcons = {
  check: require('lucide-react').Check,
  crown: require('lucide-react').Crown,
  users: require('lucide-react').Users,
  zap: require('lucide-react').Zap,
  shield: require('lucide-react').Shield,
  brain: require('lucide-react').Brain,
  cpu: require('lucide-react').Cpu,
  globe: require('lucide-react').Globe,
  lock: require('lucide-react').Lock,
  star: require('lucide-react').Star,
}

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-dark-50/50 dark:bg-dark-950/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-4 py-1.5 mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
            </span>
            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
              SIMPLE PRICING
            </span>
          </div>
          <h2 className="mb-4 text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-balance">
            Simple, Transparent
            <br />
            <span className="gradient-text">Pricing</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-dark-600 dark:text-dark-300 text-balance">
            Start free, upgrade when you're ready. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricingTiers.map((tier, index) => {
            const isLifetime = tier.name === 'Lifetime'
            const shadowColor = isLifetime ? 'rgba(255,100,0,0.3)' : 'rgba(0,230,118,0.15)'
            const popularRing = tier.popular ? 'ring-2 ring-primary-500' : ''
            const hoverBorder = tier.popular ? 'ring-2 ring-primary-500' : 'hover:border-primary-500/30'

            return (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className={`relative group ${popularRing}`}>
                  <div className={`relative glass rounded-2xl p-6 sm:p-8 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_${shadowColor}] border border-white/10 dark:border-dark-800/50 ${hoverBorder}`}>
                  {/* Popular Badge */}
                  {tier.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-primary-500 to-primary-400 text-white text-xs font-bold">
                        {tier.badge}
                      </span>
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-white mb-1">{tier.name}</h3>
                    <p className="text-dark-400 dark:text-dark-400">{tier.description}</p>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    {tier.price.monthly === 0 && tier.price.yearly === 0 && tier.price.lifetime > 0 ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-white">₹{tier.price.lifetime.toLocaleString()}</span>
                        <span className="text-dark-400 dark:text-dark-400 text-sm">one-time</span>
                      </div>
                    ) : tier.price.monthly === 0 ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-white">Free</span>
                        <span className="text-dark-400 dark:text-dark-400">forever</span>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-white">₹{tier.price.monthly}</span>
                        <span className="text-dark-400 dark:text-dark-400">/month</span>
                      </div>
                    )}
                    {tier.price.yearly > 0 && tier.price.monthly > 0 && (
                      <p className="text-xs text-dark-400 dark:text-dark-400 mt-1">
                        or ₹{tier.price.yearly}/year (save {(1 - tier.price.yearly / (tier.price.monthly * 12)) * 100}%)
                      </p>
                    )}
                    {tier.price.lifetime > 0 && tier.price.monthly > 0 && (
                      <p className="text-xs text-primary-400 mt-1">Lifetime: ₹{tier.price.lifetime.toLocaleString()}</p>
                    )}
                  </div>

                  {/* CTA Button */}
                  <button
                    className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                      tier.ctaVariant === 'primary'
                        ? 'bg-gradient-to-r from-primary-500 to-primary-400 text-white hover:from-primary-600 hover:to-primary-500 shadow-lg shadow-primary-500/30'
                        : 'bg-transparent border-2 border-primary-500 text-primary-500 hover:bg-primary-500/10'
                    }`}
                  >
                    {tier.cta}
                  </button>

                  {/* Popular Badge */}
                  {tier.popular && (
                    <div className="mt-4 text-center">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 text-xs font-semibold">
                        <Star className="w-3 h-3" />
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="mt-8 pt-6 border-t border-white/10 dark:border-dark-800/50">
                    <h4 className="text-sm font-semibold text-dark-400 dark:text-dark-400 mb-4">What's Included</h4>
                    <ul className="space-y-3">
                      {tier.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                            <Check className="w-3.5 h-3.5 text-primary-500" />
                          </div>
                          <span className={`text-sm ${feature.included ? 'text-dark-300 dark:text-dark-300' : 'text-dark-500 dark:text-dark-500 line-through'}`}>
                            {feature.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <h3 className="text-center text-2xl font-bold text-white mb-10">Still have questions?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              { q: 'Can I cancel my subscription anytime?', a: 'Yes, you can cancel anytime. You\'ll continue to have access until the end of your billing period.' },
              { q: 'Is there a free trial for Premium?', a: 'Yes! Premium comes with a 7-day free trial. No credit card required to start.' },
              { q: 'What happens when my child turns 18?', a: 'The account converts to a standard adult account with all Premium features retained.' },
              { q: 'Can I use this on multiple devices?', a: 'Yes! Your account syncs across all devices. Family sharing supports up to 5 devices on Lifetime.' },
            ].map((faq, index) => (
              <details key={index} className="group glass rounded-xl p-6">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="font-medium text-white">{faq.q}</span>
                  <ChevronDown className="w-5 h-5 text-primary-500 transition-transform group-open:rotate-180" />
                </summary>
                <div className="mt-4 text-dark-400 dark:text-dark-400 animate-slide-down">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}