import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Check, X, HelpCircle, ArrowRight,
  MessageCircle, Zap, Building2
} from 'lucide-react'

const pricingPlans = [
  {
    name: 'Starter',
    icon: MessageCircle,
    monthlyPrice: 500000,
    yearlyPrice: 400000,
    description: 'Untuk bisnis yang baru mulai dengan WhatsApp Business',
    features: [
      { name: '1,000 conversations/bulan', included: true },
      { name: '1 WhatsApp number', included: true },
      { name: 'Basic chatbot', included: true },
      { name: 'Broadcast campaigns', included: true },
      { name: 'Email support', included: true },
      { name: 'Basic analytics', included: true },
      { name: 'Template management', included: true },
      { name: 'Contact management', included: true },
      { name: 'Advanced chatbot dengan AI', included: false },
      { name: 'Team inbox', included: false },
      { name: 'Automation workflows', included: false },
      { name: 'Integrations', included: false },
      { name: 'Priority support', included: false },
      { name: 'Custom reports', included: false },
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Growth',
    icon: Zap,
    monthlyPrice: 2000000,
    yearlyPrice: 1600000,
    description: 'Untuk bisnis yang sedang scaling dan butuh fitur advanced',
    features: [
      { name: '10,000 conversations/bulan', included: true },
      { name: '3 WhatsApp numbers', included: true },
      { name: 'Basic chatbot', included: true },
      { name: 'Broadcast campaigns', included: true },
      { name: 'Email support', included: true },
      { name: 'Basic analytics', included: true },
      { name: 'Template management', included: true },
      { name: 'Contact management', included: true },
      { name: 'Advanced chatbot dengan AI', included: true },
      { name: 'Team inbox (5 agents)', included: true },
      { name: 'Automation workflows', included: true },
      { name: 'Integrations', included: true },
      { name: 'Priority support', included: true },
      { name: 'Custom reports', included: false },
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    icon: Building2,
    monthlyPrice: null,
    yearlyPrice: null,
    description: 'Untuk enterprise dengan kebutuhan khusus dan volume tinggi',
    features: [
      { name: 'Unlimited conversations', included: true },
      { name: 'Unlimited WhatsApp numbers', included: true },
      { name: 'Basic chatbot', included: true },
      { name: 'Broadcast campaigns', included: true },
      { name: 'Email support', included: true },
      { name: 'Basic analytics', included: true },
      { name: 'Template management', included: true },
      { name: 'Contact management', included: true },
      { name: 'Advanced chatbot dengan AI', included: true },
      { name: 'Team inbox (unlimited agents)', included: true },
      { name: 'Automation workflows', included: true },
      { name: 'Integrations', included: true },
      { name: 'Priority support', included: true },
      { name: 'Custom reports', included: true },
      { name: 'Dedicated account manager', included: true },
      { name: 'SLA guarantee', included: true },
      { name: 'On-premise option', included: true },
      { name: 'Custom integrations', included: true },
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

const conversationPricing = [
  { type: 'Marketing', description: 'Promotional messages, offers, updates', price: 500 },
  { type: 'Utility', description: 'Order updates, shipping notifications', price: 300 },
  { type: 'Service', description: 'Customer-initiated conversations', price: 200 },
  { type: 'Authentication', description: 'OTP dan verification messages', price: 150 },
]

const faqs = [
  {
    question: 'Apa itu conversation?',
    answer: 'Conversation adalah sesi percakapan 24 jam antara bisnis dan customer. Dalam 24 jam tersebut, Anda bisa mengirim unlimited messages. Meta menghitung billing berdasarkan conversation, bukan per message.',
  },
  {
    question: 'Bagaimana Meta menghitung biaya?',
    answer: 'Meta menagih biaya berdasarkan jenis conversation: Marketing (promotional), Utility (transactional), Service (customer-initiated), dan Authentication (OTP). Setiap jenis memiliki rate yang berbeda.',
  },
  {
    question: 'Apakah ada setup fee?',
    answer: 'Tidak ada setup fee untuk semua plan. Anda hanya membayar subscription bulanan dan usage-based conversation fees dari Meta.',
  },
  {
    question: 'Bisa upgrade atau downgrade kapan saja?',
    answer: 'Ya, Anda bisa upgrade atau downgrade plan kapan saja. Perubahan akan berlaku di billing cycle berikutnya. Pro-rata calculation untuk upgrade segera.',
  },
  {
    question: 'Apakah ada free trial?',
    answer: 'Ya, semua plan mendapat 14 hari free trial dengan akses penuh ke semua fitur. Tidak perlu kartu kredit untuk memulai.',
  },
  {
    question: 'Bagaimana dengan WhatsApp number?',
    answer: 'Anda bisa menggunakan nomor WhatsApp yang sudah ada atau kami bantu setup nomor baru. Proses verifikasi Meta Business biasanya memakan waktu 1-3 hari kerja.',
  },
]

const formatPrice = (price) => {
  if (price === null) return 'Custom'
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price).replace('IDR', 'Rp')
}

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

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
              Simple, <span className="text-gradient">Transparent Pricing</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
              Pay for what you use. No hidden fees, no surprises.
              Start free dan scale sesuai kebutuhan bisnis.
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex items-center gap-4 p-2 rounded-full glass">
              <button
                onClick={() => setIsYearly(false)}
                className={`px-6 py-2 rounded-full transition-all ${
                  !isYearly ? 'bg-primary text-white' : 'text-gray-400'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsYearly(true)}
                className={`px-6 py-2 rounded-full transition-all flex items-center gap-2 ${
                  isYearly ? 'bg-primary text-white' : 'text-gray-400'
                }`}
              >
                Yearly
                <span className="text-xs bg-accent-purple/20 text-accent-purple px-2 py-0.5 rounded-full">
                  Save 20%
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`glass rounded-3xl p-8 relative ${
                  plan.popular ? 'border-primary ring-2 ring-primary/20' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full bg-primary text-white text-sm font-medium glow-green">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <plan.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                </div>

                <div className="mb-4">
                  {plan.monthlyPrice !== null ? (
                    <>
                      <span className="text-4xl font-bold">
                        {formatPrice(isYearly ? plan.yearlyPrice : plan.monthlyPrice)}
                      </span>
                      <span className="text-gray-500">/bulan</span>
                      {isYearly && (
                        <p className="text-sm text-primary mt-1">
                          Billed annually ({formatPrice(plan.yearlyPrice * 12)}/year)
                        </p>
                      )}
                    </>
                  ) : (
                    <span className="text-4xl font-bold">Custom</span>
                  )}
                </div>

                <p className="text-gray-400 mb-6">{plan.description}</p>

                <Link
                  to="/contact"
                  className={`block text-center py-3 rounded-xl mb-8 ${
                    plan.popular ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  {plan.cta}
                </Link>

                <div className="space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature.name} className="flex items-center gap-3">
                      {feature.included ? (
                        <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-gray-800 flex items-center justify-center">
                          <X className="w-3 h-3 text-gray-600" />
                        </div>
                      )}
                      <span className={feature.included ? 'text-gray-300' : 'text-gray-600'}>
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversation Pricing */}
      <section className="py-24 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-4">
              Conversation-Based <span className="text-gradient">Pricing</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Selain subscription, Anda membayar biaya per conversation ke Meta.
              Conversation termasuk dalam plan dan sisanya dicharge sesuai usage.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="glass rounded-2xl overflow-hidden">
              <div className="grid grid-cols-3 gap-4 p-4 bg-white/5 border-b border-white/10 font-semibold">
                <div>Conversation Type</div>
                <div>Description</div>
                <div className="text-right">Price/Conversation</div>
              </div>
              {conversationPricing.map((item, index) => (
                <motion.div
                  key={item.type}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="grid grid-cols-3 gap-4 p-4 border-b border-white/5 last:border-0"
                >
                  <div className="font-medium text-primary">{item.type}</div>
                  <div className="text-gray-400 text-sm">{item.description}</div>
                  <div className="text-right font-semibold">{formatPrice(item.price)}</div>
                </motion.div>
              ))}
            </div>

            <p className="text-center text-gray-500 text-sm mt-6">
              * Harga dapat berubah sesuai kebijakan Meta. Free tier conversations termasuk dalam plan.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-dark">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-4">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-gray-400">Got questions? We've got answers.</p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold pr-4">{faq.question}</span>
                  <HelpCircle className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                    openFaq === index ? 'rotate-180' : ''
                  }`} />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 text-gray-400">
                    {faq.answer}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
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
              Still Have Questions?
            </h2>
            <p className="text-gray-400 mb-8">
              Talk to our team to find the right plan for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary inline-flex items-center justify-center gap-2">
                Contact Sales <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-secondary inline-flex items-center justify-center gap-2">
                Start Free Trial
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
