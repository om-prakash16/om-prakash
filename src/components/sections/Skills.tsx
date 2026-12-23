'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FileText,
  FileCheck,
  Users,
  CreditCard,
  CopyCheck,
  Clock,
  Scale,
  ClipboardCheck,
  Layers,
  Receipt,
  Banknote,
  Send,
  FileMinus,
  PhoneCall,
  BookOpen,
  BookMarked,
  Landmark,
  BarChart3,
  TrendingUp,
  PieChart,
  CalendarCheck,
  Hourglass,
  FileSpreadsheet,
  ShoppingCart,
  AlertCircle,
  ClipboardList,
  CheckSquare,
  GitPullRequest,
  Wallet,
} from 'lucide-react'
import { type LucideIcon } from 'lucide-react'

type SkillLevel = 'experience' | 'learning'

interface Skill {
  name: string
  level: SkillLevel
  icon: LucideIcon
  accent: string
}

interface Category {
  key: string
  label: string
  subtitle: string
  accent: string
  glow: string
  skills: Skill[]
}

const CATEGORIES: Category[] = [
  {
    key: 'ap',
    label: 'Accounts Payable (AP)',
    subtitle: 'Vendor invoices, verification, matching & payment workflows',
    accent: '#00e5ff',
    glow: 'rgba(0,229,255,0.15)',
    skills: [
      { name: 'Invoice Processing', level: 'experience', icon: FileText, accent: '#00e5ff' },
      { name: 'Invoice Verification', level: 'experience', icon: FileCheck, accent: '#00e5ff' },
      { name: 'Vendor Management', level: 'experience', icon: Users, accent: '#00e5ff' },
      { name: 'Payment Processing', level: 'experience', icon: CreditCard, accent: '#00e5ff' },
      { name: 'Duplicate Invoice Identification', level: 'experience', icon: CopyCheck, accent: '#00e5ff' },
      { name: 'AP Aging', level: 'learning', icon: Clock, accent: '#22d3ee' },
      { name: 'Vendor Reconciliation', level: 'experience', icon: Scale, accent: '#00e5ff' },
      { name: 'Purchase Order Matching', level: 'learning', icon: ClipboardCheck, accent: '#22d3ee' },
      { name: 'Two-Way and Three-Way Matching', level: 'learning', icon: Layers, accent: '#22d3ee' },
    ],
  },
  {
    key: 'ar',
    label: 'Accounts Receivable (AR)',
    subtitle: 'Customer billing, cash application & collections support',
    accent: '#8b5cf6',
    glow: 'rgba(139,92,246,0.15)',
    skills: [
      { name: 'Customer Invoicing', level: 'experience', icon: Receipt, accent: '#8b5cf6' },
      { name: 'Cash Application', level: 'experience', icon: Banknote, accent: '#8b5cf6' },
      { name: 'Payment Posting', level: 'experience', icon: Send, accent: '#8b5cf6' },
      { name: 'Customer Account Reconciliation', level: 'experience', icon: Scale, accent: '#8b5cf6' },
      { name: 'AR Aging', level: 'learning', icon: Clock, accent: '#a78bfa' },
      { name: 'Outstanding Invoice Follow-up', level: 'experience', icon: PhoneCall, accent: '#8b5cf6' },
      { name: 'Credit Notes', level: 'learning', icon: FileMinus, accent: '#a78bfa' },
      { name: 'Collections Support', level: 'learning', icon: Users, accent: '#a78bfa' },
    ],
  },
  {
    key: 'fundamentals',
    label: 'Accounting Fundamentals',
    subtitle: 'Core US GAAP concepts, reconciliations & financial statements',
    accent: '#10b981',
    glow: 'rgba(16,185,129,0.15)',
    skills: [
      { name: 'General Ledger', level: 'learning', icon: BookOpen, accent: '#10b981' },
      { name: 'Journal Entries', level: 'learning', icon: BookMarked, accent: '#10b981' },
      { name: 'Bank Reconciliation', level: 'learning', icon: Landmark, accent: '#10b981' },
      { name: 'Trial Balance', level: 'learning', icon: BarChart3, accent: '#10b981' },
      { name: 'Profit and Loss Statement', level: 'learning', icon: TrendingUp, accent: '#10b981' },
      { name: 'Balance Sheet', level: 'learning', icon: PieChart, accent: '#10b981' },
      { name: 'Month-End Closing', level: 'learning', icon: CalendarCheck, accent: '#10b981' },
      { name: 'Accruals and Prepayments', level: 'learning', icon: Hourglass, accent: '#10b981' },
      { name: 'Financial Reporting', level: 'learning', icon: FileSpreadsheet, accent: '#10b981' },
    ],
  },
  {
    key: 'o2c',
    label: 'Order-to-Cash (O2C)',
    subtitle: 'End-to-end customer billing & cash collection lifecycle',
    accent: '#3b82f6',
    glow: 'rgba(59,130,246,0.15)',
    skills: [
      { name: 'Sales Order Processing', level: 'learning', icon: ShoppingCart, accent: '#3b82f6' },
      { name: 'Customer Billing', level: 'experience', icon: Receipt, accent: '#3b82f6' },
      { name: 'Invoice Generation', level: 'experience', icon: FileText, accent: '#3b82f6' },
      { name: 'Payment Collection', level: 'learning', icon: Banknote, accent: '#60a5fa' },
      { name: 'Cash Application', level: 'experience', icon: CheckSquare, accent: '#3b82f6' },
      { name: 'Dispute Management', level: 'learning', icon: AlertCircle, accent: '#60a5fa' },
      { name: 'Accounts Receivable Reconciliation', level: 'experience', icon: Scale, accent: '#3b82f6' },
    ],
  },
  {
    key: 'p2p',
    label: 'Procure-to-Pay (P2P)',
    subtitle: 'Purchasing, invoice matching, approvals & vendor settlement',
    accent: '#f59e0b',
    glow: 'rgba(245,158,11,0.15)',
    skills: [
      { name: 'Purchase Requisitions', level: 'learning', icon: ClipboardList, accent: '#f59e0b' },
      { name: 'Purchase Orders', level: 'learning', icon: ClipboardCheck, accent: '#f59e0b' },
      { name: 'Invoice Receipt', level: 'experience', icon: FileText, accent: '#f59e0b' },
      { name: 'Invoice Matching', level: 'experience', icon: Layers, accent: '#f59e0b' },
      { name: 'Approval Workflows', level: 'experience', icon: GitPullRequest, accent: '#f59e0b' },
      { name: 'Vendor Payments', level: 'experience', icon: Wallet, accent: '#f59e0b' },
      { name: 'AP Reconciliation', level: 'experience', icon: Scale, accent: '#f59e0b' },
    ],
  },
]

function SkillCard({ skill, delay }: { skill: Skill; delay: number }) {
  const Icon = skill.icon
  const isExp = skill.level === 'experience'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, margin: '-40px' }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{
        borderColor: skill.accent,
        boxShadow: `0 0 20px ${skill.accent}20`,
        y: -2,
      }}
      className="skill-card group cursor-default justify-between"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className="flex items-center justify-center size-10 rounded-xl shrink-0"
          style={{ background: `${skill.accent}14` }}
        >
          <Icon size={19} style={{ color: skill.accent }} />
        </div>
        <p className="text-sm font-medium text-white/90 truncate" title={skill.name}>
          {skill.name}
        </p>
      </div>

      <span
        className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
          isExp
            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
            : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
        }`}
      >
        {isExp ? 'Experience' : 'Learning'}
      </span>
    </motion.div>
  )
}

export default function Skills() {
  const [filter, setFilter] = useState<'all' | 'experience' | 'learning'>('all')

  return (
    <section id="skills" className="relative w-full min-h-screen bg-[#060611] overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-cyan-500/[0.03] blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-emerald-500/[0.03] blur-[120px]" />
      </div>

      <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-24 lg:py-32">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 lg:mb-20"
        >
          <span className="label text-[#00e5ff] block mb-5">Core Competencies</span>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-6">
            <h2 className="heading-xl text-white leading-none">
              ACCOUNTING
              <br />
              <span className="text-gray-700">SKILLS</span>
            </h2>
            <p className="body-lg text-gray-400 max-w-lg">
              Distinguishing hands-on operational experience from SunTec Web Services and accounting concepts currently being learned and practiced.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2.5 mt-6">
            {[
              { id: 'all', label: 'All Skills' },
              { id: 'experience', label: 'Professional Experience' },
              { id: 'learning', label: 'Currently Learning' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as 'all' | 'experience' | 'learning')}
                className={`px-5 py-2 rounded-full text-xs font-bold tracking-wide transition-all duration-300 border ${
                  filter === tab.id
                    ? 'bg-gradient-to-r from-[#00e5ff]/20 to-[#8b5cf6]/20 text-white border-[#00e5ff]/40 shadow-[0_0_18px_rgba(0,229,255,0.12)]'
                    : 'bg-white/[0.03] text-gray-400 border-white/[0.06] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="h-px w-full origin-left bg-gradient-to-r from-white/10 via-white/5 to-transparent mt-8"
          />
        </motion.div>

        {/* Category Groups */}
        <div className="flex flex-col gap-10">
          {CATEGORIES.map((category, index) => {
            const visibleSkills = category.skills.filter(
              (s) => filter === 'all' || s.level === filter
            )
            if (visibleSkills.length === 0) return null

            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: '-60px' }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-3xl p-6 md:p-8 backdrop-blur-xl"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  boxShadow:
                    'inset 0 1px 0 rgba(255,255,255,0.04), 0 20px 60px rgba(0,0,0,0.3)',
                }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
                  <div className="flex items-center gap-3">
                    <span
                      className="block size-2.5 rounded-full"
                      style={{
                        background: category.accent,
                        boxShadow: `0 0 8px ${category.accent}60`,
                      }}
                    />
                    <h3
                      className="text-sm font-bold uppercase tracking-[0.18em]"
                      style={{ color: category.accent }}
                    >
                      {category.label}
                    </h3>
                  </div>
                  <p className="text-xs text-gray-500">{category.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {visibleSkills.map((skill, i) => (
                    <SkillCard
                      key={skill.name}
                      skill={skill}
                      delay={i * 0.04}
                    />
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
