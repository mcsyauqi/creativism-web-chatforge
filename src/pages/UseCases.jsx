import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ShoppingCart, Building2, Heart, ArrowRight,
  TrendingUp, Clock, Users, MessageCircle,
  Check, Star, Quote
} from 'lucide-react'

const caseStudies = [
  {
    id: 'ecommerce',
    category: 'E-Commerce',
    company: 'Fashion Store XYZ',
    logo: '🛍️',
    industry: 'Fashion & Apparel',
    employees: '50-100',
    icon: ShoppingCart,
    gradient: 'from-primary to-accent-cyan',
    challenge: 'Fashion Store XYZ menghadapi masalah abandoned cart yang tinggi (75%), respons CS yang lambat (average 4 jam), dan tidak ada sistem untuk follow-up customers secara otomatis.',
    solution: [
      'Automated abandoned cart recovery dengan WhatsApp reminder',
      'AI chatbot untuk handle FAQ dan product inquiries 24/7',
      'Order update notifications (confirmation, shipping, delivered)',
      'Personalized product recommendations berdasarkan purchase history',
    ],
    results: [
      { metric: '35%', label: 'Cart Recovery Rate', icon: ShoppingCart },
      { metric: '80%', label: 'CS Queries by Bot', icon: MessageCircle },
      { metric: '-60%', label: 'Response Time', icon: Clock },
      { metric: 'Rp 500M', label: 'Additional Revenue', icon: TrendingUp },
    ],
    quote: 'ChatForge completely transformed how we engage with customers. The abandoned cart feature alone recovered Rp 500M in just 6 months. ROI-nya luar biasa!',
    author: 'Sarah Wijaya',
    role: 'Head of Marketing',
    timeline: '3 months implementation',
  },
  {
    id: 'fintech',
    category: 'Fintech',
    company: 'Lending Platform ABC',
    logo: '💳',
    industry: 'Financial Services',
    employees: '100-500',
    icon: Building2,
    gradient: 'from-accent-purple to-primary',
    challenge: 'Lending Platform ABC membutuhkan reliable OTP delivery, payment reminder yang efektif, dan soft collection yang tidak mengganggu customer experience.',
    solution: [
      'OTP delivery via WhatsApp dengan 99.9% delivery rate',
      'Automated payment reminder sequence (D-3, D-1, D-Day)',
      'Soft collection messages dengan friendly tone',
      'Customer service chatbot untuk handle inquiries',
    ],
    results: [
      { metric: '99.9%', label: 'OTP Delivery Rate', icon: Check },
      { metric: '+25%', label: 'Collection Rate', icon: TrendingUp },
      { metric: '-60%', label: 'Call Center Volume', icon: Users },
      { metric: '< 1s', label: 'OTP Delivery Time', icon: Clock },
    ],
    quote: 'Sebelum ChatForge, OTP delivery rate kami cuma 92% via SMS. Sekarang 99.9% via WhatsApp. Customer satisfaction naik drastis karena mereka prefer WhatsApp.',
    author: 'Budi Santoso',
    role: 'VP of Operations',
    timeline: '2 months implementation',
  },
  {
    id: 'healthcare',
    category: 'Healthcare',
    company: 'HealthCare Clinic Chain',
    logo: '🏥',
    industry: 'Healthcare',
    employees: '200-500',
    icon: Heart,
    gradient: 'from-accent-cyan to-accent-purple',
    challenge: 'Clinic chain dengan 20+ lokasi menghadapi no-show rate tinggi (30%), manual appointment reminder, dan kesulitan communicate lab results ke patients.',
    solution: [
      'Automated appointment reminders (D-1, H-2)',
      'Lab result notification dengan secure document sharing',
      'Chatbot untuk appointment booking dan rescheduling',
      'Patient satisfaction surveys post-visit',
    ],
    results: [
      { metric: '-40%', label: 'No-Show Rate', icon: Clock },
      { metric: '90%', label: 'Patient Satisfaction', icon: Star },
      { metric: '70%', label: 'Queries Automated', icon: MessageCircle },
      { metric: '+30%', label: 'Booking Efficiency', icon: TrendingUp },
    ],
    quote: 'No-show rate turun dari 30% ke 18% dalam 3 bulan. Patients appreciate reminder via WhatsApp karena lebih personal dan tidak miss. Staff kami jadi lebih produktif.',
    author: 'Dr. Amanda Lee',
    role: 'Chief Operations Officer',
    timeline: '4 months implementation',
  },
]

const industries = [
  { name: 'E-Commerce', count: '2,500+', icon: ShoppingCart },
  { name: 'Financial Services', count: '800+', icon: Building2 },
  { name: 'Healthcare', count: '500+', icon: Heart },
  { name: 'Education', count: '400+', icon: Users },
  { name: 'Travel & Hospitality', count: '350+', icon: TrendingUp },
  { name: 'F&B', count: '600+', icon: MessageCircle },
]

export default function UseCases() {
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
              <Star className="w-4 h-4 text-primary" />
              <span className="text-sm text-gray-300">Success Stories</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-family-heading)] mb-6">
              See How Businesses
              <br />
              <span className="text-gradient">Transform with ChatForge</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
              Real stories dari real businesses yang menggunakan ChatForge
              untuk scale customer communication dan drive revenue.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 bg-dark-lighter border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass rounded-xl p-4 text-center card-hover"
              >
                <industry.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="font-semibold">{industry.name}</p>
                <p className="text-sm text-primary">{industry.count} businesses</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {/* Header */}
                <div className="flex flex-wrap items-center gap-4 mb-8">
                  <span className={`px-4 py-2 rounded-full bg-gradient-to-r ${study.gradient} text-white text-sm font-medium`}>
                    {study.category}
                  </span>
                  <span className="text-gray-500">{study.industry}</span>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-500">{study.employees} employees</span>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                  {/* Left */}
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="text-5xl">{study.logo}</div>
                      <div>
                        <h2 className="text-3xl font-bold">{study.company}</h2>
                        <p className="text-gray-500">{study.timeline}</p>
                      </div>
                    </div>

                    <div className="mb-8">
                      <h3 className="text-lg font-semibold text-accent-purple mb-3">Challenge</h3>
                      <p className="text-gray-400">{study.challenge}</p>
                    </div>

                    <div className="mb-8">
                      <h3 className="text-lg font-semibold text-primary mb-3">Solution</h3>
                      <ul className="space-y-3">
                        {study.solution.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <Check className="w-3 h-3 text-primary" />
                            </div>
                            <span className="text-gray-300">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Quote */}
                    <div className="glass rounded-2xl p-6">
                      <Quote className="w-8 h-8 text-primary/30 mb-4" />
                      <p className="text-gray-300 italic mb-4">"{study.quote}"</p>
                      <div>
                        <p className="font-semibold">{study.author}</p>
                        <p className="text-sm text-gray-500">{study.role}, {study.company}</p>
                      </div>
                    </div>
                  </div>

                  {/* Right - Results */}
                  <div>
                    <h3 className="text-lg font-semibold text-accent-cyan mb-6">Results</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {study.results.map((result) => (
                        <motion.div
                          key={result.label}
                          initial={{ opacity: 0, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          className="glass rounded-2xl p-6 card-hover"
                        >
                          <result.icon className="w-8 h-8 text-primary mb-4" />
                          <div className="text-3xl font-bold text-gradient mb-2">{result.metric}</div>
                          <p className="text-sm text-gray-500">{result.label}</p>
                        </motion.div>
                      ))}
                    </div>

                    {/* Dashboard Preview */}
                    <div className="glass rounded-2xl p-6 mt-6 h-64 flex items-center justify-center">
                      <div className="text-center">
                        <study.icon className="w-16 h-16 text-primary/50 mx-auto mb-4" />
                        <p className="text-gray-500">Dashboard Analytics Preview</p>
                      </div>
                    </div>
                  </div>
                </div>

                {index < caseStudies.length - 1 && (
                  <div className="border-b border-white/5 mt-16" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* More Industries */}
      <section className="py-24 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-4">
              Works for <span className="text-gradient">Every Industry</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              ChatForge digunakan oleh berbagai industri untuk berbagai use cases.
              Whatever your business, we've got you covered.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Retail & E-Commerce', examples: 'Order updates, cart recovery, product recommendations' },
              { title: 'Financial Services', examples: 'OTP, payment reminders, account notifications' },
              { title: 'Healthcare', examples: 'Appointment reminders, lab results, patient surveys' },
              { title: 'Education', examples: 'Class schedules, fee reminders, announcements' },
              { title: 'Travel & Hospitality', examples: 'Booking confirmations, check-in reminders, reviews' },
              { title: 'Real Estate', examples: 'Property inquiries, viewing schedules, updates' },
            ].map((industry, index) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 card-hover"
              >
                <h3 className="text-lg font-semibold mb-2">{industry.title}</h3>
                <p className="text-sm text-gray-400">{industry.examples}</p>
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
              Ready to Write Your Success Story?
            </h2>
            <p className="text-gray-400 mb-8">
              Join 10,000+ businesses yang sudah transform customer communication dengan ChatForge.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary inline-flex items-center justify-center gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-secondary inline-flex items-center justify-center gap-2">
                Schedule Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
