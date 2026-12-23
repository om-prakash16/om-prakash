'use client'

import { motion } from 'framer-motion'
import { FileCheck2, Receipt, Scale } from 'lucide-react'
import { type LucideIcon } from 'lucide-react'

interface ExpertiseCard {
  icon: LucideIcon
  color: string
  title: string
  desc: string
}

const CARDS: ExpertiseCard[] = [
  {
    icon: FileCheck2,
    color: '#00e5ff',
    title: 'Accounts Payable (AP)',
    desc: 'Invoice processing, verification, vendor account management, payment-related workflows, and duplicate invoice checks with BILL.com.',
  },
  {
    icon: Receipt,
    color: '#8b5cf6',
    title: 'Accounts Receivable (AR)',
    desc: 'Billing and invoicing workflows, customer account management, transaction verification, and payment posting support.',
  },
  {
    icon: Scale,
    color: '#10b981',
    title: 'Reconciliation & Compliance',
    desc: 'Supporting vendor, customer, and bank reconciliations while maintaining financial record accuracy and process compliance.',
  },
]

const TARGET_ROLES = [
  'US Accounts Payable Specialist',
  'US Accounts Receivable Specialist',
  'US Accountant',
  'Accounting Associate',
  'AP Analyst',
  'AR Analyst',
  'Billing Specialist',
  'Bookkeeper',
  'O2C Associate',
  'P2P Associate',
  'Finance Operations Associate',
]

const sectionVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  },
}

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full min-h-screen bg-[#060611] overflow-hidden"
    >
      <div className="dot-pattern absolute inset-0 pointer-events-none" />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: '900px',
          height: '900px',
          background:
            'radial-gradient(circle, rgba(0,229,255,0.03) 0%, rgba(139,92,246,0.02) 40%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-24 lg:py-32">
        {/* Two-column header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20 lg:mb-24 items-end">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={fadeUp}
          >
            <span className="label text-[#00e5ff] block mb-5">Professional Profile</span>
            <h2 className="heading-xl leading-none">
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(135deg, #ffffff 0%, #00e5ff 50%, #8b5cf6 100%)',
                }}
              >
                ABOUT
              </span>
              <br />
              <span className="text-gray-700">ME</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={sectionVariants}
            className="flex flex-col justify-end gap-5"
          >
            <motion.p
              variants={fadeUp}
              className="text-xl md:text-2xl font-bold leading-snug text-white tracking-tight"
            >
              US Accounting and Finance Operations professional with{' '}
              <span className="text-[#00e5ff]">approximately 2 years of experience</span>{' '}
              at <span className="text-[#8b5cf6]">SunTec Web Services</span>.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="body-lg text-gray-400 max-w-xl"
            >
              US Accounting and Finance Operations professional with approximately 2 years of experience in US accounting workflows at SunTec Web Services. Hands-on exposure to Accounts Payable, Accounts Receivable, billing, invoice processing, payment-related workflows, and accounting operations using BILL.com and RetailBackbone. Focused on financial accuracy, reconciliation, process compliance, and efficient accounting operations.
            </motion.p>
          </motion.div>
        </div>

        {/* Expertise Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={sectionVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16"
        >
          {CARDS.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.8,
                      delay: i * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
                className="group relative rounded-[28px] p-[1px] card-lift"
              >
                <div
                  className="absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${card.color}20, transparent 50%, ${card.color}10)`,
                  }}
                />

                <div
                  className="relative rounded-[28px] p-10 h-full backdrop-blur-xl overflow-hidden"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                  }}
                >
                  <div
                    className="absolute top-0 left-8 right-8 h-[2px] rounded-full"
                    style={{ backgroundColor: card.color }}
                  />

                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8"
                    style={{ backgroundColor: `${card.color}1A` }}
                  >
                    <Icon
                      size={26}
                      strokeWidth={1.8}
                      style={{ color: card.color }}
                    />
                  </div>

                  <h3 className="heading-md text-white mb-4">{card.title}</h3>
                  <p className="text-gray-400 leading-relaxed font-medium">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Target Roles for Recruiters */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-white/[0.06] bg-white/[0.02] p-6 md:p-8"
        >
          <span className="label text-[#00e5ff] block mb-4">
            Target Roles &amp; Career Focus
          </span>
          <div className="flex flex-wrap gap-2.5">
            {TARGET_ROLES.map((role) => (
              <span
                key={role}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold border border-white/[0.08] bg-white/[0.03] text-gray-300"
              >
                {role}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
