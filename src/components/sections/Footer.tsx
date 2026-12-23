'use client'

import { motion } from 'framer-motion'
import { Linkedin, Mail, ChevronUp } from 'lucide-react'
import ContactForm from '@/components/ui/ContactForm'

const SOCIALS = [
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: 'https://linkedin.com/in/om-prakash-kr/',
    color: '#0077b5',
    label: 'Connect',
  },
  {
    name: 'Email',
    icon: Mail,
    href: 'mailto:prakash.om.global@gmail.com',
    color: '#00e5ff',
    label: 'Write',
  },
]

const NAV_FOOTER = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Accounting Skills', href: '#skills' },
  { name: 'Software', href: '#software' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer id="contact" className="relative w-full bg-[#060611] overflow-hidden">
      <div className="section-divider" />

      <div className="absolute top-0 left-1/4 w-[500px] h-[400px] bg-[#00e5ff]/[0.04] blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] bg-[#8b5cf6]/[0.04] blur-[160px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        {/* ══ HERO CONNECT BLOCK ══ */}
        <div className="py-24 lg:py-32 border-b border-white/[0.06]">
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-16">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1"
            >
              <span className="label text-[#00e5ff] block mb-5">Get in touch</span>
              <h2 className="text-[clamp(3rem,8vw,7rem)] font-black tracking-tighter leading-[0.9] text-white mb-8">
                LET&apos;S
                <br />
                <span className="text-gradient">CONNECT</span>
              </h2>
              <p className="body-lg text-gray-400 max-w-md mb-8">
                Open to opportunities in US Accounting, Accounts Payable (AP), Accounts Receivable (AR), Billing Operations, and Finance Operations.
              </p>

              {/* Quick Info */}
              <div className="flex flex-wrap gap-6 mb-8">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-gray-600 mb-1.5">
                    Email
                  </p>
                  <a
                    href="mailto:prakash.om.global@gmail.com"
                    className="text-sm font-bold text-white hover:text-[#00e5ff] transition-colors"
                  >
                    prakash.om.global@gmail.com
                  </a>
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-gray-600 mb-1.5">
                    Location
                  </p>
                  <p className="text-sm font-bold text-white">India</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-gray-600 mb-1.5">
                    Status
                  </p>
                  <p className="text-sm font-bold text-[#10b981] flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]" />
                    </span>
                    Open to Work
                  </p>
                </div>
              </div>

              {/* Direct Connect Cards */}
              <div className="flex flex-wrap gap-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target={s.name !== 'Email' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 py-3 hover:bg-white/[0.06] hover:border-[#00e5ff]/40 transition-all duration-300"
                    aria-label={s.name}
                  >
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-xl"
                      style={{ background: `${s.color}18`, color: s.color }}
                    >
                      <s.icon size={17} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">{s.name}</p>
                      <p
                        className="text-[10px] font-bold tracking-[0.15em] uppercase"
                        style={{ color: s.color }}
                      >
                        {s.label}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full lg:w-[480px] flex-shrink-0"
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>

        {/* ══ FOOTER BOTTOM ══ */}
        <div className="py-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <p className="text-white font-black text-sm mb-1 tracking-tight">
              Om Prakash Kumar
            </p>
            <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-gray-500">
              US Accounting · Accounts Payable (AP) · Accounts Receivable (AR) · BILL.com · Billing Operations
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_FOOTER.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[10px] font-bold tracking-[0.18em] uppercase text-gray-500 hover:text-[#00e5ff] transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-600 whitespace-nowrap">
              © {new Date().getFullYear()} Om Prakash Kumar
            </p>

            <a
              href="#home"
              className="flex items-center justify-center w-9 h-9 rounded-full border border-white/[0.06] bg-white/[0.02] text-gray-500 hover:text-[#00e5ff] hover:border-[#00e5ff]/30 hover:bg-[#00e5ff]/5 transition-all duration-300"
              aria-label="Back to top"
            >
              <ChevronUp size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
