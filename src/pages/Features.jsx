import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Send, Bot, Users, Zap, BarChart3, Plug,
  MessageSquare, Clock, Target, Globe,
  Shield, Workflow, UserCheck, FileText,
  ArrowRight, Check, ChevronRight
} from 'lucide-react'

const mainFeatures = [
  {
    id: 'broadcast',
    title: 'Broadcast & Campaigns',
    description: 'Send messages ke ribuan contacts sekaligus dengan personalization yang powerful.',
    icon: Send,
    gradient: 'from-primary to-secondary',
    capabilities: [
      'Send to unlimited contacts simultaneously',
      'Personalization: {{name}}, {{order_id}}, custom fields',
      'Rich media: images, videos, documents, buttons',
      'Scheduling: immediate or scheduled delivery',
      'Audience segmentation by tags & attributes',
      'A/B testing for message optimization',
      'Template approval management',
      'Import contacts via CSV or API',
    ],
    stats: [
      { label: 'Messages/second', value: '1,000+' },
      { label: 'Avg. Delivery Rate', value: '99.9%' },
      { label: 'Template Library', value: '50+' },
    ],
  },
  {
    id: 'chatbot',
    title: 'Smart Chatbot Builder',
    description: 'Buat chatbot intelligent dengan visual flow builder tanpa coding.',
    icon: Bot,
    gradient: 'from-accent-purple to-primary',
    capabilities: [
      'Drag-and-drop flow builder',
      'AI intent recognition & NLP',
      'Quick replies & interactive buttons',
      'Conditional logic & branching',
      'Variable storage & user context',
      'Human handoff with context transfer',
      'Multi-language support (ID, EN, etc.)',
      'Pre-built templates for common use cases',
    ],
    stats: [
      { label: 'Response Time', value: '<1s' },
      { label: 'Intent Accuracy', value: '95%' },
      { label: 'Languages', value: '10+' },
    ],
  },
  {
    id: 'inbox',
    title: 'Team Inbox',
    description: 'Unified inbox untuk semua conversations dengan multi-agent collaboration.',
    icon: Users,
    gradient: 'from-accent-cyan to-accent-purple',
    capabilities: [
      'Unified inbox for all conversations',
      'Multi-agent support with roles',
      'Auto-assignment rules (round-robin, skill-based)',
      'Internal notes & mentions',
      'Canned responses & quick replies',
      'Tags & categorization',
      'SLA tracking & alerts',
      'Customer history & context',
    ],
    stats: [
      { label: 'Agents', value: 'Unlimited' },
      { label: 'Avg. Response', value: '-60%' },
      { label: 'CSAT Score', value: '+25%' },
    ],
  },
  {
    id: 'automation',
    title: 'Automation Engine',
    description: 'Automate repetitive tasks dan trigger actions based on events.',
    icon: Zap,
    gradient: 'from-primary to-accent-cyan',
    capabilities: [
      'Keyword-based triggers',
      'Time-based automation (schedule)',
      'Event triggers (new order, payment, etc.)',
      'Drip campaigns & sequences',
      'Re-engagement sequences',
      'Cart abandonment recovery',
      'Birthday & anniversary messages',
      'Custom webhook triggers',
    ],
    stats: [
      { label: 'Time Saved', value: '80%' },
      { label: 'Triggers', value: '50+' },
      { label: 'Conversion Boost', value: '+35%' },
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics & Reporting',
    description: 'Comprehensive insights untuk optimize performance campaigns.',
    icon: BarChart3,
    gradient: 'from-secondary to-primary',
    capabilities: [
      'Message delivery & read rates',
      'Response rate analytics',
      'Chatbot performance metrics',
      'Agent performance dashboard',
      'Campaign ROI tracking',
      'Custom report builder',
      'Export to CSV/Excel',
      'Real-time dashboards',
    ],
    stats: [
      { label: 'Data Points', value: '100+' },
      { label: 'Reports', value: 'Custom' },
      { label: 'Real-time', value: 'Yes' },
    ],
  },
  {
    id: 'integrations',
    title: 'Integrations',
    description: 'Connect dengan tools favorit untuk workflow yang seamless.',
    icon: Plug,
    gradient: 'from-accent-purple to-secondary',
    capabilities: [
      'E-commerce: Shopify, WooCommerce, Tokopedia, Shopee',
      'CRM: HubSpot, Salesforce, Zoho',
      'Help Desk: Zendesk, Freshdesk',
      'Payment: Midtrans, Xendit',
      'Custom API & Webhooks',
      'Zapier integration',
      'Google Sheets sync',
      'Custom integrations available',
    ],
    stats: [
      { label: 'Integrations', value: '50+' },
      { label: 'API Uptime', value: '99.9%' },
      { label: 'Setup Time', value: '<5min' },
    ],
  },
]

const additionalFeatures = [
  {
    icon: MessageSquare,
    title: 'Message Templates',
    description: 'Pre-approved templates untuk transactional dan marketing messages.',
  },
  {
    icon: Clock,
    title: 'Scheduling',
    description: 'Schedule messages untuk dikirim pada waktu optimal.',
  },
  {
    icon: Target,
    title: 'Audience Segmentation',
    description: 'Target customers berdasarkan behavior dan attributes.',
  },
  {
    icon: Globe,
    title: 'Multi-Language',
    description: 'Support untuk multiple languages dengan auto-detection.',
  },
  {
    icon: Shield,
    title: 'Security & Compliance',
    description: 'Enterprise-grade security dengan data encryption.',
  },
  {
    icon: Workflow,
    title: 'Workflow Builder',
    description: 'Visual workflow builder untuk complex automation.',
  },
  {
    icon: UserCheck,
    title: 'Contact Management',
    description: 'Centralized contact database dengan rich profiles.',
  },
  {
    icon: FileText,
    title: 'Template Library',
    description: 'Ready-to-use templates untuk berbagai use cases.',
  },
]

export default function Features() {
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
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm text-gray-300">Powerful Features</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-family-heading)] mb-6">
              Everything You Need to
              <br />
              <span className="text-gradient">Master WhatsApp</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
              Platform lengkap dengan semua tools untuk broadcast, chatbot, automation, dan analytics.
              Didesain untuk scale dari startup hingga enterprise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary inline-flex items-center justify-center gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/pricing" className="btn-secondary inline-flex items-center justify-center gap-2">
                View Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {mainFeatures.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} mb-6`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-4">
                    {feature.title}
                  </h2>
                  <p className="text-lg text-gray-400 mb-8">
                    {feature.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {feature.capabilities.map((capability) => (
                      <li key={capability} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-gray-300">{capability}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-4">
                    {feature.stats.map((stat) => (
                      <div key={stat.label} className="glass rounded-xl px-4 py-3">
                        <div className="text-xl font-bold text-primary">{stat.value}</div>
                        <div className="text-xs text-gray-500">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="relative">
                    <div className={`absolute -inset-4 bg-gradient-to-r ${feature.gradient} opacity-20 rounded-3xl blur-xl`} />
                    <div className="glass rounded-3xl p-8 h-80 flex items-center justify-center relative">
                      <div className="text-center">
                        <feature.icon className="w-20 h-20 text-primary mx-auto mb-4 opacity-50" />
                        <p className="text-gray-500">Feature Preview</p>
                        <p className="text-sm text-gray-600">{feature.title}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-24 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-4">
              And <span className="text-gradient">Much More</span>
            </h2>
            <p className="text-gray-400">Additional features to power your WhatsApp communication</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass rounded-2xl p-6 card-hover"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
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
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-gray-400 mb-8">
              Try all features free for 14 days. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary inline-flex items-center justify-center gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/developers" className="btn-secondary inline-flex items-center justify-center gap-2">
                View API Docs <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
