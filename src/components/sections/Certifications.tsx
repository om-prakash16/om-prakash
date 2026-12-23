'use client'

import { motion } from 'framer-motion'
import { Award, BookOpen, Calculator, Table2, Users, Landmark, FileCheck2, Clock } from 'lucide-react'
import { type LucideIcon } from 'lucide-react'

interface LearningTrack {
  title: string
  provider: string
  focus: string
  status: 'In Progress'
  icon: LucideIcon
  accent: string
}

const CERTIFICATIONS: LearningTrack[] = [
  {
    title: 'QuickBooks Online Certification',
    provider: 'Intuit QuickBooks',
    focus: 'Chart of accounts, vendor/customer workflows, bank feeds, reconciliation, and reporting.',
    status: 'In Progress',
    icon: Calculator,
    accent: '#10b981',
  },
  {
    title: 'Intuit Bookkeeping Certification',
    provider: 'Intuit Academy',
    focus: 'Double-entry bookkeeping, assets, liabilities, equity, and financial statement fundamentals.',
    status: 'In Progress',
    icon: Award,
    accent: '#00e5ff',
  },
  {
    title: 'Accounting Fundamentals',
    provider: 'Self-Paced Study',
    focus: 'General Ledger, journal entries, trial balance, accruals, prepayments, and month-end close.',
    status: 'In Progress',
    icon: BookOpen,
    accent: '#8b5cf6',
  },
  {
    title: 'Excel for Accounting',
    provider: 'Practical Training',
    focus: 'Reconciliation templates, Pivot Tables, XLOOKUP/VLOOKUP, and AP/AR aging schedules.',
    status: 'In Progress',
    icon: Table2,
    accent: '#22c55e',
  },
  {
    title: 'Payroll Fundamentals',
    provider: 'US Accounting Study',
    focus: 'Gross-to-net pay, FICA withholdings, employer payroll taxes, and payroll journal entries.',
    status: 'In Progress',
    icon: Users,
    accent: '#f59e0b',
  },
  {
    title: 'US GAAP Fundamentals',
    provider: 'US Accounting Standards',
    focus: 'Accrual basis accounting, revenue recognition, matching principle, and financial reporting.',
    status: 'In Progress',
    icon: Landmark,
    accent: '#3b82f6',
  },
  {
    title: 'AP and AR Training',
    provider: 'Applied Operations & Study',
    focus: '3-way matching, P2P/O2C controls, cash application, and vendor/customer reconciliations.',
    status: 'In Progress',
    icon: FileCheck2,
    accent: '#ec4899',
  },
]

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative w-full bg-[#060611] overflow-hidden"
    >
      <div className="dot-pattern absolute inset-0 opacity-20 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#10b981]/[0.03] blur-[160px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-24 lg:py-32">
        <div className="section-divider mb-20" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 lg:mb-20"
        >
          <span className="label text-[#00e5ff] block mb-5">
            Continuous Professional Development
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="heading-xl text-white leading-none">
              CERTIFICATIONS
              <br />
              <span className="text-gray-700">&amp; LEARNING</span>
            </h2>
            <p className="body-lg text-gray-400 max-w-lg">
              Active learning tracks in US accounting, bookkeeping, and cloud accounting systems. Completed credentials will be added upon official certification.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert, i) => {
            const Icon = cert.icon
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl bg-white/[0.02] border border-white/[0.06] p-6 flex flex-col justify-between hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-400"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center"
                      style={{ backgroundColor: `${cert.accent}18` }}
                    >
                      <Icon size={20} style={{ color: cert.accent }} />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/30 text-amber-300">
                      <Clock size={11} />
                      {cert.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1">{cert.title}</h3>
                  <p className="text-xs font-semibold mb-3" style={{ color: cert.accent }}>
                    {cert.provider}
                  </p>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {cert.focus}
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
