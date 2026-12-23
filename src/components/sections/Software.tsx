'use client'

import { motion } from 'framer-motion'
import {
  CreditCard,
  Layers,
  Calculator,
  Table2,
  BookOpen,
  Building2,
  Globe2,
  ScanLine,
} from 'lucide-react'
import { type LucideIcon } from 'lucide-react'

interface SoftwareTool {
  name: string
  category: string
  status: 'Professional Experience' | 'Learning & Practice' | 'Familiarization'
  desc: string
  icon: LucideIcon
  accent: string
}

const TOOLS: SoftwareTool[] = [
  {
    name: 'BILL.com',
    category: 'AP / AR & Payment Automation',
    status: 'Professional Experience',
    desc: 'Hands-on experience in US Accounts Payable, invoice processing, approval workflows, and payment-related operations at SunTec Web Services.',
    icon: CreditCard,
    accent: '#00e5ff',
  },
  {
    name: 'RetailBackbone',
    category: 'Billing & Operations Workflow',
    status: 'Professional Experience',
    desc: 'Practical experience handling billing datasets, invoice verification, and structured accounting operations at SunTec Web Services.',
    icon: Layers,
    accent: '#8b5cf6',
  },
  {
    name: 'QuickBooks Online',
    category: 'Cloud Accounting & Bookkeeping',
    status: 'Learning & Practice',
    desc: 'Practicing chart of accounts setup, vendor/customer invoicing, bank feeds, reconciliation, and financial reporting in a practice company.',
    icon: Calculator,
    accent: '#10b981',
  },
  {
    name: 'Microsoft Excel',
    category: 'Spreadsheets & Reconciliation',
    status: 'Learning & Practice',
    desc: 'Working with structured accounting schedules, VLOOKUP/XLOOKUP, Pivot Tables, aging summaries, and reconciliation templates.',
    icon: Table2,
    accent: '#22c55e',
  },
  {
    name: 'Xero',
    category: 'Cloud Accounting Platform',
    status: 'Familiarization',
    desc: 'Building familiarity with Xero invoicing, bank reconciliation, and AP/AR ledger workflows for small-to-midsize businesses.',
    icon: BookOpen,
    accent: '#3b82f6',
  },
  {
    name: 'Sage',
    category: 'Accounting & Finance Suite',
    status: 'Familiarization',
    desc: 'Exploring general ledger structure, vendor bill entry, and financial reporting concepts in Sage accounting environments.',
    icon: Building2,
    accent: '#14b8a6',
  },
  {
    name: 'NetSuite',
    category: 'Cloud ERP Financials',
    status: 'Familiarization',
    desc: 'Learning enterprise O2C and P2P process flows, subsidiary structures, and ERP-level AP/AR controls.',
    icon: Globe2,
    accent: '#f59e0b',
  },
  {
    name: 'Dext',
    category: 'Receipt & Invoice Capture',
    status: 'Familiarization',
    desc: 'Understanding automated invoice extraction, coding, and pre-accounting document preparation workflows.',
    icon: ScanLine,
    accent: '#ec4899',
  },
]

export default function Software() {
  return (
    <section
      id="software"
      className="relative w-full bg-[#060611] overflow-hidden"
    >
      <div className="dot-pattern absolute inset-0 opacity-25 pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[#00e5ff]/[0.04] blur-[160px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-24 lg:py-32">
        <div className="section-divider mb-20" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 lg:mb-20"
        >
          <span className="label text-[#00e5ff] block mb-5">Systems &amp; Platforms</span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="heading-xl text-white leading-none">
              ACCOUNTING
              <br />
              <span className="text-gray-700">SOFTWARE</span>
            </h2>
            <p className="body-lg text-gray-400 max-w-lg">
              Clear distinction between production tools used at SunTec Web Services (BILL.com &amp; RetailBackbone) and platforms being actively practiced or familiarized.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TOOLS.map((tool, i) => {
            const Icon = tool.icon
            const isProd = tool.status === 'Professional Experience'
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-3xl bg-white/[0.02] border border-white/[0.06] p-6 flex flex-col justify-between hover:bg-white/[0.05] hover:border-white/[0.14] transition-all duration-400 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center"
                      style={{ backgroundColor: `${tool.accent}18` }}
                    >
                      <Icon size={22} style={{ color: tool.accent }} />
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                        isProd
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                          : tool.status === 'Learning & Practice'
                          ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
                          : 'bg-white/[0.04] border-white/[0.1] text-gray-400'
                      }`}
                    >
                      {tool.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1">{tool.name}</h3>
                  <p className="text-xs font-semibold mb-3" style={{ color: tool.accent }}>
                    {tool.category}
                  </p>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
