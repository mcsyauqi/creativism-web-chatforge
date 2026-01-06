import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Code, Terminal, Webhook, Book, Download,
  ArrowRight, ChevronRight, Zap, Globe
} from 'lucide-react'
import CodeBlock from '../components/CodeBlock'

const quickStartCode = `// Install ChatForge SDK
npm install @chatforge/node

// Initialize client
import ChatForge from '@chatforge/node';

const client = new ChatForge({
  apiKey: process.env.CHATFORGE_API_KEY
});

// Send your first message
const response = await client.messages.send({
  to: '+628123456789',
  type: 'text',
  text: {
    body: 'Hello from ChatForge! 🚀'
  }
});

console.log('Message sent:', response.messageId);`

const templateCode = `// Send template message with parameters
await client.messages.send({
  to: '+628123456789',
  type: 'template',
  template: {
    name: 'order_update',
    language: { code: 'id' },
    components: [
      {
        type: 'body',
        parameters: [
          { type: 'text', text: 'John Doe' },
          { type: 'text', text: 'ORD-12345' },
          { type: 'text', text: 'Dikirim' }
        ]
      }
    ]
  }
});`

const webhookCode = `// Express.js webhook handler
app.post('/webhook/chatforge', (req, res) => {
  const { event, data } = req.body;

  switch (event) {
    case 'message.received':
      console.log('New message from:', data.from);
      console.log('Message:', data.text);
      // Handle incoming message
      break;

    case 'message.delivered':
      console.log('Message delivered:', data.messageId);
      break;

    case 'message.read':
      console.log('Message read:', data.messageId);
      break;
  }

  res.status(200).send('OK');
});`

const endpoints = [
  {
    method: 'POST',
    path: '/v1/messages',
    description: 'Send a message to a WhatsApp user',
    badge: 'Core',
  },
  {
    method: 'GET',
    path: '/v1/messages/{id}',
    description: 'Get message status and details',
    badge: 'Core',
  },
  {
    method: 'POST',
    path: '/v1/templates',
    description: 'Create a new message template',
    badge: 'Templates',
  },
  {
    method: 'GET',
    path: '/v1/templates',
    description: 'List all approved templates',
    badge: 'Templates',
  },
  {
    method: 'GET',
    path: '/v1/conversations',
    description: 'List conversations with pagination',
    badge: 'Inbox',
  },
  {
    method: 'POST',
    path: '/v1/chatbot/flows',
    description: 'Create or update chatbot flow',
    badge: 'Chatbot',
  },
  {
    method: 'POST',
    path: '/v1/broadcasts',
    description: 'Create a broadcast campaign',
    badge: 'Broadcast',
  },
  {
    method: 'GET',
    path: '/v1/analytics/messages',
    description: 'Get message analytics',
    badge: 'Analytics',
  },
]

const sdks = [
  {
    name: 'Node.js',
    command: 'npm install @chatforge/node',
    icon: '🟢',
    language: 'JavaScript/TypeScript',
  },
  {
    name: 'Python',
    command: 'pip install chatforge',
    icon: '🐍',
    language: 'Python 3.7+',
  },
  {
    name: 'PHP',
    command: 'composer require chatforge/sdk',
    icon: '🐘',
    language: 'PHP 7.4+',
  },
  {
    name: 'REST API',
    command: 'curl -X POST https://api.chatforge.id/v1/...',
    icon: '🌐',
    language: 'Any language',
  },
]

const webhookEvents = [
  { event: 'message.received', description: 'Incoming message from user' },
  { event: 'message.sent', description: 'Message successfully sent' },
  { event: 'message.delivered', description: 'Message delivered to device' },
  { event: 'message.read', description: 'Message read by recipient' },
  { event: 'message.failed', description: 'Message delivery failed' },
  { event: 'chatbot.handoff', description: 'Chatbot escalates to human' },
  { event: 'conversation.started', description: 'New conversation initiated' },
  { event: 'conversation.closed', description: 'Conversation marked as resolved' },
]

export default function Developers() {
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
              <Terminal className="w-4 h-4 text-accent-purple" />
              <span className="text-sm text-gray-300">Developer Documentation</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-family-heading)] mb-6">
              Build Powerful
              <br />
              <span className="text-gradient">WhatsApp Integrations</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
              RESTful API yang simple, SDKs untuk semua platform favorit,
              dan documentation yang comprehensive untuk developer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary inline-flex items-center justify-center gap-2">
                Get API Key <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#quickstart"
                className="btn-secondary inline-flex items-center justify-center gap-2"
              >
                <Book className="w-4 h-4" />
                Quick Start
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Start */}
      <section id="quickstart" className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 mb-6">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm text-primary">Quick Start</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-6">
                Start Sending Messages in <span className="text-gradient">5 Minutes</span>
              </h2>
              <p className="text-gray-400 mb-8">
                Install SDK, initialize client dengan API key, dan kirim pesan pertama.
                Simple, straightforward, no BS.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-sm font-bold text-primary">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Install SDK</h4>
                    <p className="text-sm text-gray-500">npm install @chatforge/node</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-sm font-bold text-primary">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Get API Key</h4>
                    <p className="text-sm text-gray-500">From dashboard settings</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-sm font-bold text-primary">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Send Message</h4>
                    <p className="text-sm text-gray-500">Call the API and done!</p>
                  </div>
                </div>
              </div>

              <Link to="/contact" className="inline-flex items-center gap-2 text-primary hover:underline">
                Get your API key <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-accent-purple/20 to-accent-cyan/20 rounded-3xl blur-xl" />
                <CodeBlock code={quickStartCode} language="javascript" showLineNumbers />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* API Reference */}
      <section className="py-24 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-4">
              API <span className="text-gradient">Reference</span>
            </h2>
            <p className="text-gray-400">RESTful API endpoints untuk semua operasi</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="glass rounded-2xl overflow-hidden">
              {endpoints.map((endpoint, index) => (
                <motion.div
                  key={endpoint.path}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between p-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className={`px-2 py-1 rounded text-xs font-mono font-bold ${
                      endpoint.method === 'GET' ? 'bg-accent-cyan/20 text-accent-cyan' : 'bg-primary/20 text-primary'
                    }`}>
                      {endpoint.method}
                    </span>
                    <code className="text-sm text-gray-300">{endpoint.path}</code>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-500 hidden md:block">{endpoint.description}</span>
                    <span className="px-2 py-1 rounded-full bg-white/5 text-xs text-gray-400">
                      {endpoint.badge}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link to="/contact" className="inline-flex items-center gap-2 text-primary hover:underline">
                View Full API Reference <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Template Messages */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-accent-purple/20 via-primary/20 to-accent-cyan/20 rounded-3xl blur-xl" />
                <CodeBlock code={templateCode} language="javascript" showLineNumbers />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-6">
                Template <span className="text-gradient">Messages</span>
              </h2>
              <p className="text-gray-400 mb-6">
                Kirim pre-approved templates dengan dynamic parameters.
                Support untuk header, body, footer, dan interactive buttons.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Dynamic parameter substitution',
                  'Header with media (image, video, document)',
                  'Interactive buttons (quick reply, URL, call)',
                  'Multi-language templates',
                  'Template status tracking',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-300">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SDKs */}
      <section className="py-24 bg-dark-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-4">
              Official <span className="text-gradient">SDKs</span>
            </h2>
            <p className="text-gray-400">Native SDKs untuk platform favorit developer</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sdks.map((sdk, index) => (
              <motion.div
                key={sdk.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 card-hover"
              >
                <div className="text-4xl mb-4">{sdk.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{sdk.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{sdk.language}</p>
                <code className="block text-xs text-primary bg-primary/10 px-3 py-2 rounded-lg overflow-x-auto">
                  {sdk.command}
                </code>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Webhooks */}
      <section className="py-24 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 mb-6">
                <Webhook className="w-4 h-4 text-accent-cyan" />
                <span className="text-sm text-accent-cyan">Real-time Events</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-6">
                Webhooks for <span className="text-gradient">Real-time Updates</span>
              </h2>
              <p className="text-gray-400 mb-8">
                Receive real-time notifications untuk semua events:
                incoming messages, delivery status, read receipts, dan more.
              </p>

              <div className="glass rounded-xl overflow-hidden">
                <div className="p-4 bg-white/5 border-b border-white/10 font-semibold text-sm">
                  Available Events
                </div>
                {webhookEvents.map((item) => (
                  <div key={item.event} className="flex items-center justify-between p-4 border-b border-white/5 last:border-0">
                    <code className="text-sm text-primary">{item.event}</code>
                    <span className="text-sm text-gray-500">{item.description}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-accent-cyan/20 via-primary/20 to-accent-purple/20 rounded-3xl blur-xl" />
                <CodeBlock code={webhookCode} language="javascript" showLineNumbers />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Postman Collection */}
      <section className="py-24 bg-dark-lighter">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 md:p-12 text-center"
          >
            <Download className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Postman Collection
            </h2>
            <p className="text-gray-400 mb-8">
              Download Postman collection untuk test semua API endpoints dengan mudah.
              Pre-configured environment variables included.
            </p>
            <button className="btn-primary inline-flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download Collection
            </button>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-dark relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-purple/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-family-heading)] mb-6">
              Ready to Build?
            </h2>
            <p className="text-gray-400 mb-8">
              Get your API key dan mulai integrate ChatForge ke aplikasi kamu.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary inline-flex items-center justify-center gap-2">
                Get API Key <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-secondary inline-flex items-center justify-center gap-2">
                Contact Support
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
