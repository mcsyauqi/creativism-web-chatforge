import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  MessageCircle, Users, Globe, Award,
  ArrowRight, Zap, Shield, Heart,
  Target, Rocket, Check
} from 'lucide-react'

const stats = [
  { value: '500M+', label: 'Messages Delivered' },
  { value: '10,000+', label: 'Happy Businesses' },
  { value: '99.9%', label: 'Platform Uptime' },
  { value: '24/7', label: 'Support Available' },
]

const timeline = [
  {
    year: '2021',
    title: 'ChatForge Founded',
    description: 'Started with a vision to make WhatsApp Business API accessible to all Indonesian businesses.',
  },
  {
    year: '2022',
    title: 'Meta Partnership',
    description: 'Became official Meta Business Partner, providing direct API access and premium support.',
  },
  {
    year: '2023',
    title: '5,000 Businesses',
    description: 'Reached 5,000 active businesses milestone with 100M+ messages delivered.',
  },
  {
    year: '2024',
    title: 'AI-Powered Chatbot',
    description: 'Launched advanced AI chatbot with natural language processing capabilities.',
  },
]

const team = [
  {
    name: 'Ahmad Rizki',
    role: 'CEO & Co-founder',
    bio: 'Former product lead at major tech unicorn. 10+ years in tech startups.',
    avatar: '👨‍💼',
  },
  {
    name: 'Sarah Chen',
    role: 'CTO & Co-founder',
    bio: 'Ex-senior engineer at leading e-commerce platform. Expert in scalable systems.',
    avatar: '👩‍💻',
  },
  {
    name: 'Budi Hartono',
    role: 'Head of Product',
    bio: 'Product leader with experience at multiple fintech startups.',
    avatar: '👨‍🔬',
  },
  {
    name: 'Lisa Wijaya',
    role: 'Head of Customer Success',
    bio: 'Customer experience expert. Passionate about helping businesses grow.',
    avatar: '👩‍💼',
  },
]

const values = [
  {
    icon: Target,
    title: 'Customer First',
    description: 'Every feature we build, every decision we make is centered around customer success.',
  },
  {
    icon: Zap,
    title: 'Move Fast',
    description: 'We iterate quickly, ship frequently, and learn from feedback.',
  },
  {
    icon: Shield,
    title: 'Trust & Security',
    description: 'Enterprise-grade security. Your data is safe with us.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'We genuinely care about helping Indonesian businesses succeed.',
  },
]

const partners = [
  'Meta Business Partner',
  'AWS Partner',
  'Google Cloud Partner',
]

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 bg-gradient-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-family-heading)] mb-6">
              About <span className="text-gradient">ChatForge</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Kami membangun platform yang membuat WhatsApp Business API
              accessible untuk semua bisnis Indonesia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-dark-lighter border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <p className="text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <Rocket className="w-4 h-4 text-primary" />
                <span className="text-sm text-gray-300">Our Story</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-6">
                Born from <span className="text-gradient">Frustration</span>
              </h2>
              <div className="space-y-4 text-gray-400">
                <p>
                  ChatForge lahir dari frustasi: bisnis Indonesia kesulitan memanfaatkan
                  WhatsApp Business API yang powerful tapi kompleks.
                </p>
                <p>
                  Setup yang ribet, dokumentasi yang membingungkan, dan kebutuhan tim
                  developer yang besar membuat banyak bisnis tidak bisa mengakses
                  teknologi ini.
                </p>
                <p>
                  Kami membangun platform yang membuat WhatsApp API accessible -
                  tanpa perlu tim developer besar, tanpa setup yang ribet.
                  Visual builders, pre-built templates, dan support yang responsive.
                </p>
                <p>
                  Sejak 2021, kami sudah membantu 10,000+ bisnis mengirim lebih dari
                  500 juta pesan dan menghasilkan miliaran rupiah revenue tambahan
                  melalui WhatsApp.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="glass rounded-3xl p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <MessageCircle className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">ChatForge</h3>
                    <p className="text-gray-500">Est. 2021</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {timeline.map((item, index) => (
                    <div key={item.year} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                          {item.year.slice(-2)}
                        </div>
                        {index < timeline.length - 1 && (
                          <div className="w-px h-full bg-white/10 mt-2" />
                        )}
                      </div>
                      <div className="pb-6">
                        <h4 className="font-semibold">{item.title}</h4>
                        <p className="text-sm text-gray-500">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-gradient-mesh">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Globe className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-6">
              Our Mission
            </h2>
            <p className="text-2xl text-gray-300 font-light italic">
              "Democratizing conversational commerce for Indonesian businesses"
            </p>
            <p className="text-gray-500 mt-6 max-w-2xl mx-auto">
              Kami percaya setiap bisnis, dari UMKM hingga enterprise, berhak
              mengakses teknologi communication yang powerful. ChatForge membuat
              itu possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-4">
              Our <span className="text-gradient">Values</span>
            </h2>
            <p className="text-gray-400">What drives us every day</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 text-center card-hover"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-4">
              Meet the <span className="text-gradient">Team</span>
            </h2>
            <p className="text-gray-400">The people behind ChatForge</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 text-center card-hover"
              >
                <div className="text-5xl mb-4">{member.avatar}</div>
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-primary text-sm mb-3">{member.role}</p>
                <p className="text-sm text-gray-500">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-4">
              Trusted <span className="text-gradient">Partnerships</span>
            </h2>
            <p className="text-gray-400">We work with the best in the industry</p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-8">
            {partners.map((partner, index) => (
              <motion.div
                key={partner}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl px-8 py-6"
              >
                <div className="flex items-center gap-3">
                  <Award className="w-6 h-6 text-primary" />
                  <span className="font-semibold">{partner}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Meta Partner Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="inline-flex items-center gap-4 glass rounded-2xl px-8 py-6">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-blue-500" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
                </svg>
              </div>
              <div className="text-left">
                <p className="font-semibold">Official Meta Business Partner</p>
                <p className="text-sm text-gray-500">Direct WhatsApp Business API Access</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-mesh">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-6">
              Ready to Join 10,000+ Businesses?
            </h2>
            <p className="text-gray-400 mb-8">
              Start your free trial today and see the difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary inline-flex items-center justify-center gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-secondary inline-flex items-center justify-center gap-2">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
