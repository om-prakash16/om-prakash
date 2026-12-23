'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Download, Printer, Mail, Linkedin, MapPin, Briefcase, Award, Wrench } from 'lucide-react'
import { useEffect } from 'react'

interface ResumeModalProps {
  open: boolean
  onClose: () => void
}

const RESUME_TEXT = `OM PRAKASH KUMAR
US Accounting Professional | Accounts Payable (AP) | Accounts Receivable (AR) | BILL.com | Billing Operations
Email: prakash.om.global@gmail.com | LinkedIn: https://linkedin.com/in/om-prakash-kr/ | Location: India

PROFESSIONAL SUMMARY
US Accounting and Finance Operations professional with approximately 2 years of experience in US accounting workflows at SunTec Web Services. Hands-on exposure to Accounts Payable, Accounts Receivable, billing, invoice processing, payment-related workflows, and accounting operations using BILL.com and RetailBackbone. Focused on financial accuracy, reconciliation, process compliance, and efficient accounting operations.

PROFESSIONAL EXPERIENCE
SunTec Web Services
Process Associate – US Accounting Operations | Approximately 2 Years
- Execute US Accounts Payable (AP) and Accounts Receivable (AR) operational workflows.
- Perform invoice processing, invoice verification, and transaction verification.
- Manage billing and invoicing workflows using BILL.com and RetailBackbone.
- Support vendor and customer account management, payment-related operations, and reconciliation support.
- Maintain financial record accuracy and process compliance across accounting operations.

CORE ACCOUNTING SKILLS
- Accounts Payable (AP): Invoice Processing, Invoice Verification, Vendor Management, Payment Processing, Duplicate Invoice Identification, AP Aging, Vendor Reconciliation, Purchase Order Matching, Two-Way & Three-Way Matching
- Accounts Receivable (AR): Customer Invoicing, Cash Application, Payment Posting, Customer Account Reconciliation, AR Aging, Outstanding Invoice Follow-up, Credit Notes, Collections Support
- Accounting Fundamentals (Learning & Practice): General Ledger, Journal Entries, Bank Reconciliation, Trial Balance, Profit & Loss Statement, Balance Sheet, Month-End Closing, Accruals & Prepayments, Financial Reporting
- Order-to-Cash (O2C) & Procure-to-Pay (P2P): Sales Order Processing, Customer Billing, Purchase Requisitions, Purchase Orders, Invoice Matching, Approval Workflows

SOFTWARE & TOOLS
- Professional Experience: BILL.com, RetailBackbone
- Learning & Familiarization: QuickBooks Online, Microsoft Excel, Xero, Sage, NetSuite, Dext

PROFESSIONAL DEVELOPMENT (IN PROGRESS)
- QuickBooks Online Certification (In Progress)
- Intuit Bookkeeping Certification (In Progress)
- Accounting Fundamentals, Excel for Accounting, Payroll Fundamentals, US GAAP Fundamentals, AP & AR Training (In Progress)
`

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  function handleDownloadTxt() {
    const blob = new Blob([RESUME_TEXT], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'Om_Prakash_Kumar_US_Accounting_Resume.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  function handlePrint() {
    const printWin = window.open('', '_blank', 'width=900,height=1000')
    if (!printWin) return
    printWin.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Om Prakash Kumar — US Accounting Resume</title>
          <style>
            * { box-sizing: border-box; margin: 0; padding: 0; }
            body { font-family: Arial, Helvetica, sans-serif; color: #111827; line-height: 1.5; padding: 36px 44px; max-width: 820px; margin: 0 auto; font-size: 12.5px; }
            h1 { font-size: 22px; font-weight: 800; letter-spacing: 0.02em; color: #0f172a; }
            .subtitle { font-size: 12px; font-weight: 700; color: #0369a1; margin-top: 4px; }
            .contact { margin-top: 8px; font-size: 11.5px; color: #475569; border-bottom: 2px solid #0f172a; padding-bottom: 12px; }
            h2 { font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 3px; margin: 16px 0 8px; }
            p { margin-bottom: 6px; color: #334155; }
            .role-row { display: flex; justify-content: space-between; font-weight: 700; color: #0f172a; margin-bottom: 2px; }
            .company { font-weight: 600; color: #0369a1; margin-bottom: 6px; }
            ul { padding-left: 18px; margin-bottom: 8px; }
            li { margin-bottom: 4px; color: #334155; }
            .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 18px; }
            @media print { body { padding: 18px 24px; } }
          </style>
        </head>
        <body>
          <h1>OM PRAKASH KUMAR</h1>
          <div class="subtitle">US Accounting Professional | Accounts Payable (AP) | Accounts Receivable (AR) | BILL.com | Billing Operations</div>
          <div class="contact">
            Email: prakash.om.global@gmail.com &nbsp;|&nbsp; LinkedIn: linkedin.com/in/om-prakash-kr/ &nbsp;|&nbsp; Location: India
          </div>

          <h2>Professional Summary</h2>
          <p>US Accounting and Finance Operations professional with approximately 2 years of experience in US accounting workflows at SunTec Web Services. Hands-on exposure to Accounts Payable, Accounts Receivable, billing, invoice processing, payment-related workflows, and accounting operations using BILL.com and RetailBackbone. Focused on financial accuracy, reconciliation, process compliance, and efficient accounting operations.</p>

          <h2>Professional Experience</h2>
          <div class="role-row">
            <span>Process Associate – US Accounting Operations</span>
            <span>Approximately 2 Years</span>
          </div>
          <div class="company">SunTec Web Services</div>
          <ul>
            <li>Executed US Accounts Payable (AP) and Accounts Receivable (AR) operational workflows.</li>
            <li>Performed invoice processing, invoice verification, and transaction verification.</li>
            <li>Managed billing and invoicing workflows using BILL.com and RetailBackbone.</li>
            <li>Supported vendor and customer account management, payment-related operations, and reconciliation support.</li>
            <li>Maintained financial record accuracy and process compliance across daily accounting operations.</li>
          </ul>

          <h2>Core Accounting Skills</h2>
          <div class="grid">
            <div>
              <p><strong>Accounts Payable (AP):</strong> Invoice Processing, Invoice Verification, Vendor Management, Payment Processing, Duplicate Invoice Identification, AP Aging, Vendor Reconciliation, PO &amp; 2-Way/3-Way Matching</p>
              <p><strong>Accounts Receivable (AR):</strong> Customer Invoicing, Cash Application, Payment Posting, Customer Account Reconciliation, AR Aging, Outstanding Invoice Follow-up, Credit Notes, Collections Support</p>
            </div>
            <div>
              <p><strong>Order-to-Cash (O2C) &amp; Procure-to-Pay (P2P):</strong> Sales Order Processing, Customer Billing, Purchase Requisitions, Purchase Orders, Invoice Matching, Approval Workflows</p>
              <p><strong>Accounting Fundamentals (In Progress):</strong> General Ledger, Journal Entries, Bank Reconciliation, Trial Balance, P&amp;L Statement, Balance Sheet, Month-End Closing, Accruals &amp; Prepayments</p>
            </div>
          </div>

          <h2>Accounting Software &amp; Tools</h2>
          <p><strong>Professional Experience:</strong> BILL.com, RetailBackbone</p>
          <p><strong>Learning &amp; Familiarization:</strong> QuickBooks Online, Microsoft Excel, Xero, Sage, NetSuite, Dext</p>

          <h2>Certifications &amp; Professional Development (In Progress)</h2>
          <p>QuickBooks Online Certification &bull; Intuit Bookkeeping Certification &bull; Accounting Fundamentals &bull; Excel for Accounting &bull; Payroll Fundamentals &bull; US GAAP Fundamentals &bull; AP and AR Training</p>
        </body>
      </html>
    `)
    printWin.document.close()
    printWin.focus()
    printWin.print()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0b0b1a] border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.8)] p-6 md:p-10"
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#00e5ff]">
                  ATS-Ready Resume
                </span>
                <h3 className="text-xl md:text-2xl font-black text-white tracking-tight mt-1">
                  Om Prakash Kumar
                </h3>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#00e5ff] to-[#8b5cf6] text-[#060611] hover:opacity-90 transition-opacity"
                >
                  <Printer size={14} />
                  Print / Save PDF
                </button>
                <button
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors"
                >
                  <Download size={14} />
                  Download TXT
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2.5 rounded-full border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Resume Body Preview */}
            <div className="space-y-6 text-sm text-gray-300">
              <div>
                <p className="text-[#00e5ff] font-semibold">
                  US Accounting Professional | Accounts Payable (AP) | Accounts Receivable (AR) | BILL.com | Billing Operations
                </p>
                <div className="flex flex-wrap gap-4 mt-2 text-xs text-gray-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail size={13} className="text-[#00e5ff]" />
                    prakash.om.global@gmail.com
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Linkedin size={13} className="text-[#00e5ff]" />
                    linkedin.com/in/om-prakash-kr/
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} className="text-[#00e5ff]" />
                    India
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5">
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">
                  Professional Summary
                </h4>
                <p className="leading-relaxed text-gray-300">
                  US Accounting and Finance Operations professional with approximately 2 years of experience in US accounting workflows at SunTec Web Services. Hands-on exposure to Accounts Payable, Accounts Receivable, billing, invoice processing, payment-related workflows, and accounting operations using BILL.com and RetailBackbone. Focused on financial accuracy, reconciliation, process compliance, and efficient accounting operations.
                </p>
              </div>

              <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Briefcase size={15} className="text-[#00e5ff]" />
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                    Professional Experience
                  </h4>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <p className="font-bold text-white">Process Associate – US Accounting Operations</p>
                  <span className="text-xs font-semibold text-[#00e5ff]">Approximately 2 Years</span>
                </div>
                <p className="text-xs font-semibold text-[#8b5cf6] mb-3">SunTec Web Services</p>
                <ul className="list-disc pl-5 space-y-1.5 text-gray-400 text-xs leading-relaxed">
                  <li>US Accounts Payable (AP) and Accounts Receivable (AR) operations.</li>
                  <li>Invoice processing, invoice verification, and transaction verification.</li>
                  <li>Billing and invoicing workflows using BILL.com and RetailBackbone.</li>
                  <li>Vendor and customer account management, payment-related operations, and reconciliation support.</li>
                  <li>Maintaining financial record accuracy and process compliance.</li>
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Wrench size={14} className="text-[#10b981]" />
                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                      Software &amp; Tools
                    </h4>
                  </div>
                  <p className="text-xs text-gray-300 mb-2">
                    <strong className="text-white">Professional Experience:</strong> BILL.com, RetailBackbone
                  </p>
                  <p className="text-xs text-gray-400">
                    <strong className="text-gray-200">Learning / Familiarization:</strong> QuickBooks Online, Microsoft Excel, Xero, Sage, NetSuite, Dext
                  </p>
                </div>

                <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Award size={14} className="text-[#f59e0b]" />
                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                      Certifications (In Progress)
                    </h4>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    QuickBooks Online Certification, Intuit Bookkeeping Certification, Accounting Fundamentals, Excel for Accounting, Payroll Fundamentals, US GAAP Fundamentals, AP &amp; AR Training.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
