'use client'

import { motion } from 'framer-motion'
import { Linkedin, Github, Twitter, Mail, Award, Zap, Brain, Cpu, Check } from 'lucide-react'

const teamMembers = [
  {
    name: 'Gunjan Kumar',
    role: 'Founder & CEO',
    bio: 'Full-stack developer, AI/ML researcher, robotics enthusiast. 18-year-old founder building NovaMind Genix. Passionate about making AI safe and accessible for children.',
    links: {
      github: 'https://github.com/gunjankumar',
      linkedin: 'https://linkedin.com/in/gunjankumar',
      twitter: 'https://twitter.com/gunjankumar',
      email: 'mailto:gunjan@novamindgenix.com',
    },
    skills: ['Full-Stack', 'AI/ML', 'Robotics', 'Kotlin', 'Compose'],
    badge: 'Founder',
    badgeColor: 'from-primary-500 to-primary-400',
  },
  {
    name: 'Dr. Priya Sharma',
    role: 'AI Safety Advisor',
    bio: 'AI Safety Researcher at IIT Delhi. PhD in Computer Science with focus on AI alignment and child safety in AI systems.',
    links: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
      email: 'mailto:priya@novamindgenix.com',
    },
    skills: ['AI Safety', 'ML Alignment', 'Child Safety', 'Ethics'],
    badge: 'AI Safety Advisor',
    badgeColor: 'from-red-500 to-red-500',
  },
  {
    name: 'Dr. Ananya Patel',
    role: 'Child Psychology Advisor',
    bio: 'Child Development Psychologist at AIIMS. Expert in child cognitive development, screen time effects, and digital wellness.',
    links: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
      email: 'mailto:ananya@novamindgenix.com',
    },
    skills: ['Child Psychology', 'Development', 'Digital Wellness', 'Screen Time'],
    badge: 'Child Psych Advisor',
    badgeColor: 'from-purple-500 to-purple-600',
  },
  {
    name: 'Rajesh Kumar',
    role: 'Robotics Advisor',
    bio: 'Senior Robotics Engineer at ISRO. Expert in embedded systems, ROS2, and space-grade robotics. Building the next generation of educational robotics.',
    links: {
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
      email: 'mailto:rajesh@novamindgenix.com',
    },
    skills: ['ROS2', 'Embedded Systems', 'Space Robotics', 'Arduino/ESP32'],
    badge: 'Robotics Advisor',
    badgeColor: 'from-orange-500 to-red-500',
  },
]

function TeamMember({ member, index }: { member: typeof teamMembers[0]; index: number }) {
  return (
    <motion.div
      key={member.name}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      <div className="group relative">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-primary-500/20 to-primary-500/10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl font-display font-bold text-primary-500/20">
              {member.name.charAt(0)}
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full transition-transform duration-500 group-hover:translate-y-0">
            <div className="flex gap-3 justify-center">
              {member.links.github && (
                <a href={member.links.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 dark:bg-dark-800/50 flex items-center justify-center text-white/70 hover:bg-primary-500/20 hover:text-primary-400 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
              )}
              {member.links.linkedin && (
                <a href={member.links.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 dark:bg-dark-800/50 flex items-center justify-center text-white/70 hover:bg-primary-500/20 hover:text-primary-400 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {member.links.twitter && (
                <a href={member.links.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 dark:bg-dark-800/50 flex items-center justify-center text-white/70 hover:bg-primary-500/20 hover:text-primary-400 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              )}
              {member.links.email && (
                <a href={member.links.email} className="w-10 h-10 rounded-lg bg-white/10 dark:bg-dark-800/50 flex items-center justify-center text-white/70 hover:bg-primary-500/20 hover:text-primary-400 transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="mt-6 text-center">
          <div className="flex items-center gap-2 justify-center mb-2">
            <h3 className="text-xl font-bold text-white">{member.name}</h3>
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${member.badgeColor} text-white text-xs`}>
              {member.badge}
            </span>
          </div>
          <p className="text-sm text-primary-400 font-medium">{member.role}</p>
          <p className="mt-2 text-sm text-dark-400 dark:text-dark-400 line-clamp-3">{member.bio}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {member.skills.map((skill) => (
              <span key={skill} className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-500/10 text-primary-400 border border-primary-500/20">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function Team() {
  return (
    <section id="team" className="py-20 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-4 py-1.5 mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
            </span>
            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
              OUR TEAM
            </span>
          </div>
          <h2 className="mb-4 text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-balance">
            Meet the Team
            <br />
            <span className="gradient-text">Behind NovaMind Genix</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-dark-600 dark:text-dark-300 text-balance">
            A passionate team of engineers, researchers, and child development experts building the future of safe AI for children.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <TeamMember key={member.name} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}