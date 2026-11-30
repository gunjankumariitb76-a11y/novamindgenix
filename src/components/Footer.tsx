'use client'

import { 
  Github, 
  Twitter, 
  Linkedin, 
  Mail, 
  Shield, 
  Download, 
  Globe,
  Bot,
  Cpu,
  Heart,
  ArrowRight,
  CheckCircle,
  Check,
  Lock,
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const footerLinks = {
  product: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Download APK', href: '#download' },
    { label: 'Documentation', href: '/docs' },
    { label: 'API Reference', href: '/docs/api' },
    { label: 'Changelog', href: '/changelog' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Team', href: '#team' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
    { label: 'Press Kit', href: '/press' },
    { label: 'Contact', href: '/contact' },
  ],
  resources: [
    { label: 'Safety Center', href: '/safety' },
    { label: 'Parental Guide', href: '/guide/parents' },
    { label: 'Developer Docs', href: '/docs/developers' },
    { label: 'Robotics SDK', href: '/robotics-sdk' },
    { label: 'API Status', href: '/status' },
    { label: 'Community Forum', href: 'https://discord.gg/novamind' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'Safety Policy', href: '/safety-policy' },
    { label: 'GDPR Compliance', href: '/gdpr' },
    { label: 'COPPA Compliance', href: '/coppa' },
  ]
}

const SocialIcons = {
  Github,
  Twitter,
  Linkedin,
  Mail,
}

const socialLinks = [
  { icon: 'Github', href: 'https://github.com/gunjankumar/novamindgenix', label: 'GitHub' },
  { icon: 'Twitter', href: 'https://twitter.com/novamindgenix', label: 'Twitter' },
  { icon: 'Linkedin', href: 'https://linkedin.com/company/novamindgenix', label: 'LinkedIn' },
  { icon: 'Mail', href: 'mailto:hello@novamindgenix.com', label: 'Email' },
]

const TrustBadgeIcons = {
  Shield,
  Lock,
  Bot,
  Globe,
}

const trustBadges = [
  { icon: 'Shield', label: 'COPPA Compliant', color: 'text-green-400' },
  { icon: 'Lock', label: 'GDPR Compliant', color: 'text-blue-400' },
  { icon: 'Shield', label: 'Zero Ads', color: 'text-purple-400' },
  { icon: 'Lock', label: 'Zero Tracking', color: 'text-orange-400' },
  { icon: 'Bot', label: 'AI Safety Certified', color: 'text-primary-400' },
  { icon: 'Globe', label: '50+ Languages', color: 'text-pink-400' },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && email.includes('@')) {
      setSubmitted(true)
      setEmail('')
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <footer className="relative bg-dark-950 border-t border-dark-800/50">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-600">
                ★
              </span>
              <span className="font-display font-bold text-xl text-white">
                NovaMind<span className="text-primary-400">Genix</span>
              </span>
            </div>
            <p className="text-dark-400 dark:text-dark-400 mb-6 max-w-xs text-sm leading-relaxed">
              Building the future of safe AI for children. 
              Zero ads. Zero tracking. 100% privacy.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2">
              {trustBadges.map((badge, index) => {
                const Icon = TrustBadgeIcons[badge.icon as keyof typeof TrustBadgeIcons]
                return (
                  <div key={index} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 dark:bg-dark-800/50 border border-white/10 dark:border-dark-800/50">
                    <Icon className={`w-4 h-4 ${badge.color}`} />
                    <span className="text-xs font-medium text-dark-300 dark:text-dark-300">{badge.label}</span>
                  </div>
                )
              })}
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => {
                const Icon = SocialIcons[social.icon as keyof typeof SocialIcons]
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-white/5 dark:bg-dark-800/50 flex items-center justify-center text-white/70 hover:bg-primary-500/20 hover:text-primary-400 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Navigation Columns */}
          <div>
            <h4 className="font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-dark-400 dark:text-dark-400 hover:text-primary-400 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-dark-400 dark:text-dark-400 hover:text-primary-400 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-dark-400 dark:text-dark-400 hover:text-primary-400 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-dark-400 dark:text-dark-400 hover:text-primary-400 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dark-800/50 my-12" />

        {/* Newsletter + Bottom Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Newsletter */}
          <div className="lg:w-1/2">
            <h4 className="font-semibold text-white mb-2">Stay Updated</h4>
            <p className="text-dark-400 dark:text-dark-400 text-sm mb-4">
              Get the latest updates on NovaMind Genix features, safety tips, and AI insights.
            </p>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-dark-800/50 border border-dark-700 rounded-lg px-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                required
                disabled={submitted}
              />
              <button
                type="submit"
                disabled={submitted || !email || !email.includes('@')}
                className="px-6 py-3 rounded-lg bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitted ? (
                  <>
                    <Check className="w-5 h-5 mr-2" />
                    Subscribed!
                  </>
                ) : (
                  <>
                    Subscribe
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </button>
            </form>
            {submitted && (
              <p className="mt-2 text-sm text-green-400 animate-fade-in">
                Thanks for subscribing! Check your inbox for confirmation.
              </p>
            )}
          </div>

          {/* Trust Indicators */}
          <div className="lg:w-1/2">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: Heart, label: 'Made with Love', color: 'text-red-400' },
                { icon: Bot, label: 'AI Powered', color: 'text-primary-400' },
                { icon: Globe, label: 'Global CDN', color: 'text-blue-400' },
                { icon: Shield, label: 'Secure & Private', color: 'text-green-400' },
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center gap-2 p-4 rounded-xl glass">
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                  <span className="text-xs font-medium text-dark-300 dark:text-dark-300 text-center">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-dark-800/50 flex flex-col lg:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 dark:text-dark-400 text-sm">
            © {new Date().getFullYear()} NovaMind Genix. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-dark-500 dark:text-dark-400">
            <Link href="/privacy" className="hover:text-primary-400 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-primary-400 transition-colors">Terms</Link>
            <Link href="/cookies" className="hover:text-primary-400 transition-colors">Cookies</Link>
            <span className="text-primary-400 font-medium">Made with ❤️ in India</span>
          </div>
        </div>
      </div>
    </footer>
  )
}