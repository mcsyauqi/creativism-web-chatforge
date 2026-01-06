import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MessageCircle, Send, Bot, Zap, BarChart3, Users,
  Plug, ArrowRight, Check, ShoppingCart, Headphones,
  Megaphone, Bell, Code, ChevronRight, Star
} from 'lucide-react'
import CodeBlock from '../components/CodeBlock'
import AnimatedCounter from '../components/AnimatedCounter'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

const heroCode = `// Send personalized messages with ChatForge API
const chatforge = require('@chatforge/node');

await chatforge.send({
  to: "+62812xxxxx",
  template: "order_update",
  params: {
    name: "{{customer_name}}",
    order_id: "{{order_id}}",
    status: "Shipped! 🚚"
  }
});`

const trustedLogos = [
  'Tokopedia', 'Bukalapak', 'Gojek', 'Traveloka',
  'Bank BCA', 'Telkomsel', 'Shopee', 'Blibli'
]

const features = [
  {
    title: 'Broadcast & Campaigns',
    description: 'Send messages ke ribuan contacts sekaligus dengan personalization, scheduling, dan template management.',
    icon: Send,
    size: 'large',
    gradient: 'from-primary/20 to-secondary/20',
  },
  {
    title: 'Smart Chatbot',
    description: 'AI-powered responses dengan flow builder drag-and-drop dan multi-language support.',
    icon: Bot,
    size: 'medium',
    gradient: 'from-accent-purple/20 to-primary/20',
  },
  {
    title: 'Automation',
    description: 'Auto-reply based on keywords, order notifications, dan abandoned cart reminders.',
    icon: Zap,
    size: 'medium',
    gradient: 'from-accent-cyan/20 to-accent-purple/20',
  },
  {
    title: 'Analytics',
    description: 'Delivery rates, read rates, dan response analytics.',
    icon: BarChart3,
    size: 'small',
    gradient: 'from-primary/20 to-accent-cyan/20',
  },
  {
    title: 'Team Inbox',
    description: 'Multi-agent support dengan assignment rules.',
    icon: Users,
    size: 'small',
    gradient: 'from-secondary/20 to-primary/20',
  },
  {
    title: 'Integrations',
    description: 'API, Webhooks, Shopify, WooCommerce, CRM.',
    icon: Plug,
    size: 'small',
    gradient: 'from-accent-purple/20 to-secondary/20',
  },
]

const steps = [
  { number: '01', title: 'Connect', description: 'Hubungkan nomor WhatsApp Business ke ChatForge dalam hitungan menit.' },
  { number: '02', title: 'Build', description: 'Buat chatbot dan automation flows dengan visual builder yang intuitif.' },
  { number: '03', title: 'Launch', description: 'Kirim campaigns dan engage customers dengan pesan personalized.' },
  { number: '04', title: 'Analyze', description: 'Track performance dengan real-time analytics dan optimize campaigns.' },
]

const useCases = {
  ecommerce: {
    title: 'E-Commerce',
    icon: ShoppingCart,
    features: ['Order confirmations', 'Shipping updates', 'Abandoned cart recovery', 'Product recommendations'],
    stat: '35% higher conversion with WhatsApp',
  },
  customerService: {
    title: 'Customer Service',
    icon: Headphones,
    features: ['24/7 chatbot support', 'FAQ automation', 'Ticket escalation', 'Satisfaction surveys'],
    stat: '80% queries handled by bot',
  },
  marketing: {
    title: 'Marketing',
    icon: Megaphone,
    features: ['Promotional broadcasts', 'New product launches', 'Flash sale alerts', 'Loyalty programs'],
    stat: '4x ROI on campaigns',
  },
  notifications: {
    title: 'Notifications',
    icon: Bell,
    features: ['Appointment reminders', 'Payment confirmations', 'OTP delivery', 'Status updates'],
    stat: '99.9% delivery rate',
  },
}

const pricingTiers = [
  {
    name: 'Starter',
    price: 'Rp 500K',
    period: '/bulan',
    description: 'Untuk bisnis yang baru mulai',
    features: ['1,000 conversations/bulan', '1 WhatsApp number', 'Basic chatbot', 'Email support'],
  },
  {
    name: 'Growth',
    price: 'Rp 2M',
    period: '/bulan',
    description: 'Untuk bisnis yang scaling',
    features: ['10,000 conversations/bulan', '3 WhatsApp numbers', 'Advanced AI chatbot', 'Priority support'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Untuk enterprise besar',
    features: ['Unlimited conversations', 'Unlimited numbers', 'Dedicated support', 'Custom SLA'],
  },
]

const testimonials = [
  {
    quote: 'ChatForge meningkatkan conversion rate kami 35% dalam 3 bulan pertama. Customer engagement naik drastis!',
    author: 'Sarah W.',
    role: 'Head of Marketing',
    company: 'Fashion Store XYZ',
    metric: '+35% Conversion',
  },
  {
    quote: 'Automation chatbot ChatForge mengurangi beban CS kami hingga 80%. Tim bisa fokus ke case yang lebih kompleks.',
    author: 'Budi S.',
    role: 'Customer Service Manager',
    company: 'Fintech Platform',
    metric: '-80% CS Load',
  },
  {
    quote: 'Setup mudah, API documentation lengkap, dan support team sangat responsif. Recommended untuk developers!',
    author: 'Andi P.',
    role: 'Tech Lead',
    company: 'Tech Startup',
    metric: '2 Jam Setup',
  },
]

const devCode = `// Quick start with ChatForge SDK
npm install @chatforge/node

// Send your first message
import ChatForge from '@chatforge/node';

const client = new ChatForge({
  apiKey: process.env.CHATFORGE_API_KEY
});

await client.messages.send({
  to: '+628123456789',
  type: 'template',
  template: {
    name: 'hello_world',
    language: 'id'
  }
});`

export default function Home() {
  const [activeUseCase, setActiveUseCase] = useState('ecommerce')

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 bg-gradient-mesh-animated">
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute top-32 left-10 md:left-20 animate-float"
          >
            <div className="glass rounded-2xl p-4 max-w-[200px]">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 text-primary" />
                </div>
                <span className="text-xs text-gray-400">ChatForge</span>
              </div>
              <p className="text-sm text-white">Halo! Ada yang bisa dibantu?</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="absolute top-48 right-10 md:right-32 animate-float-delay"
          >
            <div className="glass rounded-2xl p-4 max-w-[180px]">
              <p className="text-sm text-white mb-2">Order #12345 shipped!</p>
              <span className="text-xs text-primary">Delivered ✓✓</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="absolute bottom-32 left-20 md:left-40 animate-float-delay-2 hidden md:block"
          >
            <div className="glass rounded-2xl p-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs text-gray-400">Bot is typing...</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm text-gray-300">Official Meta Business Partner</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-family-heading)] mb-6 leading-tight">
                Forge Conversations
                <br />
                <span className="text-gradient">That Convert</span>
              </h1>

              <p className="text-lg text-gray-400 mb-8 max-w-lg">
                WhatsApp Business API untuk broadcast, chatbot, dan automation.
                Reach millions of customers dengan platform yang powerful dan mudah digunakan.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to="/contact" className="btn-primary inline-flex items-center justify-center gap-2 animate-pulse-glow">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/developers" className="btn-secondary inline-flex items-center justify-center gap-2">
                  <Code className="w-4 h-4" />
                  View Documentation
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-white">
                    <AnimatedCounter end={500} suffix="M+" />
                  </div>
                  <p className="text-sm text-gray-500">Messages Sent</p>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-white">
                    <AnimatedCounter end={10000} suffix="+" />
                  </div>
                  <p className="text-sm text-gray-500">Businesses</p>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-white">
                    <AnimatedCounter end={99} suffix=".9%" />
                  </div>
                  <p className="text-sm text-gray-500">Uptime</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-accent-purple/20 to-accent-cyan/20 rounded-3xl blur-xl" />
                <CodeBlock code={heroCode} language="javascript" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-16 bg-dark-lighter border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-gray-500 mb-8"
          >
            Trusted by Leading Brands
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center items-center gap-8 md:gap-12"
          >
            {trustedLogos.map((logo, index) => (
              <div
                key={logo}
                className="text-gray-600 font-semibold text-lg hover:text-gray-400 transition-colors"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {logo}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-4">
              Everything You Need to
              <span className="text-gradient"> Scale Communication</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Platform lengkap untuk mengelola WhatsApp Business dengan features powerful
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`glass rounded-2xl p-6 card-hover ${
                  feature.size === 'large' ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''
                } ${feature.size === 'medium' ? '' : ''}`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>

                {feature.size === 'large' && (
                  <div className="mt-6 p-4 rounded-xl bg-white/5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-gray-400">Campaign: Flash Sale</span>
                      <span className="text-xs text-primary">Sending...</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/10">
                      <div className="w-3/4 h-full rounded-full bg-gradient-to-r from-primary to-accent-cyan" />
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-gray-500">
                      <span>7,500 / 10,000 sent</span>
                      <span>75%</span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/features" className="inline-flex items-center gap-2 text-primary hover:underline">
              Explore All Features <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gradient-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-4">
              How It <span className="text-gradient">Works</span>
            </h2>
            <p className="text-gray-400">Get started in 4 simple steps</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-px bg-gradient-to-r from-primary/50 to-transparent" />
                )}
                <div className="glass rounded-2xl p-6 h-full">
                  <span className="text-5xl font-bold text-gradient opacity-50">{step.number}</span>
                  <h3 className="text-xl font-semibold mt-4 mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-sm">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-4">
              Built for <span className="text-gradient">Every Industry</span>
            </h2>
            <p className="text-gray-400">See how businesses use ChatForge to transform customer communication</p>
          </motion.div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.entries(useCases).map(([key, value]) => (
              <button
                key={key}
                onClick={() => setActiveUseCase(key)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                  activeUseCase === key
                    ? 'bg-primary text-white'
                    : 'glass text-gray-300 hover:bg-white/10'
                }`}
              >
                <value.icon className="w-5 h-5" />
                {value.title}
              </button>
            ))}
          </div>

          {/* Content */}
          <motion.div
            key={activeUseCase}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-3xl p-8 md:p-12"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-6">{useCases[activeUseCase].title}</h3>
                <ul className="space-y-4 mb-8">
                  {useCases[activeUseCase].features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
                  <span className="text-primary font-semibold">{useCases[activeUseCase].stat}</span>
                </div>
              </div>
              <div className="glass-strong rounded-2xl p-6 h-64 flex items-center justify-center">
                <div className="text-center">
                  {(() => {
                    const Icon = useCases[activeUseCase].icon
                    return <Icon className="w-16 h-16 text-primary mx-auto mb-4" />
                  })()}
                  <p className="text-gray-400">Dashboard Preview</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/use-cases" className="inline-flex items-center gap-2 text-primary hover:underline">
              View All Case Studies <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-24 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-4">
              Simple, <span className="text-gradient">Transparent Pricing</span>
            </h2>
            <p className="text-gray-400">Start free, scale as you grow</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`glass rounded-2xl p-8 relative card-hover ${
                  tier.popular ? 'border-primary' : ''
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full bg-primary text-white text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <h3 className="text-xl font-semibold mb-2">{tier.name}</h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold">{tier.price}</span>
                  <span className="text-gray-500">{tier.period}</span>
                </div>
                <p className="text-gray-400 text-sm mb-6">{tier.description}</p>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/pricing"
                  className={`block text-center py-3 rounded-xl transition-all ${
                    tier.popular
                      ? 'btn-primary w-full'
                      : 'btn-secondary w-full'
                  }`}
                >
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/pricing" className="inline-flex items-center gap-2 text-primary hover:underline">
              See Full Pricing Details <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Developer Section */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
                <Code className="w-4 h-4 text-accent-purple" />
                <span className="text-sm text-gray-300">Developer Friendly</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-6">
                Built for <span className="text-gradient">Developers</span>
              </h2>
              <p className="text-gray-400 mb-8">
                RESTful API yang powerful, webhooks untuk real-time events, dan SDKs untuk semua platform favorit.
                Comprehensive documentation dengan contoh lengkap.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="glass rounded-xl p-4">
                  <Code className="w-6 h-6 text-primary mb-2" />
                  <h4 className="font-semibold mb-1">RESTful API</h4>
                  <p className="text-sm text-gray-500">Simple & intuitive</p>
                </div>
                <div className="glass rounded-xl p-4">
                  <Zap className="w-6 h-6 text-accent-cyan mb-2" />
                  <h4 className="font-semibold mb-1">Webhooks</h4>
                  <p className="text-sm text-gray-500">Real-time events</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mb-8">
                {['Node.js', 'Python', 'PHP', 'REST API'].map((sdk) => (
                  <span key={sdk} className="px-4 py-2 rounded-lg glass text-sm">
                    {sdk}
                  </span>
                ))}
              </div>

              <Link to="/developers" className="btn-primary inline-flex items-center gap-2">
                Read the Docs <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-accent-purple/20 via-primary/20 to-accent-cyan/20 rounded-3xl blur-xl" />
                <CodeBlock code={devCode} language="javascript" showLineNumbers />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-4">
              Loved by <span className="text-gradient">10,000+ Businesses</span>
            </h2>
            <p className="text-gray-400">See what our customers say about ChatForge</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 card-hover"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6">"{testimonial.quote}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                    <p className="text-sm text-gray-600">{testimonial.company}</p>
                  </div>
                  <div className="px-3 py-1 rounded-lg bg-primary/10 border border-primary/30">
                    <span className="text-sm text-primary font-semibold">{testimonial.metric}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-dark relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-family-heading)] mb-6">
              Ready to Transform Your
              <br />
              <span className="text-gradient">Customer Communication?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Join 10,000+ businesses already using ChatForge to connect with customers at scale.
              Start your free trial today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary inline-flex items-center justify-center gap-2 text-lg px-8 py-4 animate-pulse-glow">
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/contact" className="btn-secondary inline-flex items-center justify-center gap-2 text-lg px-8 py-4">
                Schedule Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
