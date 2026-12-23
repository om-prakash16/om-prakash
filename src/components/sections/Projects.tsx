'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  X,
  CheckCircle2,
  ClipboardCheck,
  Table2,
  Sparkles,
  CheckSquare,
  Square,
} from 'lucide-react'
import {
  ACCOUNTING_PROJECTS,
  type AccountingProject,
  type ProjectCategory,
} from '@/data/accountingProjects'

const FILTERS: ('All' | ProjectCategory)[] = [
  'All',
  'AP & P2P',
  'AR & O2C',
  'Reconciliation',
  'Reporting & Close',
]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All')
  const [selected, setSelected] = useState<AccountingProject | null>(null)
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({
    0: true,
    1: true,
  })

  const filtered = ACCOUNTING_PROJECTS.filter(
    (p) => activeFilter === 'All' || p.category === activeFilter
  )

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selected])

  function toggleChecklist(idx: number) {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }))
  }

  return (
    <section id="projects" className="relative w-full bg-[#060611] overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#8b5cf6]/5 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#00e5ff]/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-24 lg:py-32">
        <div className="section-divider mb-20" />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <span className="label text-[#00e5ff] block mb-4">
            Practical Demonstrations · Fictional Sample Data
          </span>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <h2 className="heading-xl text-white leading-none">
                ACCOUNTING
                <br />
                <span className="text-gray-700">PROJECTS</span>
              </h2>
              <p className="body-lg text-gray-400 max-w-xl mt-5">
                Interactive accounting workflows, reconciliations, and reporting demonstrations built with fictional sample data to showcase practical execution.
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 lg:justify-end max-w-lg">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all duration-300 border ${
                    activeFilter === f
                      ? 'bg-gradient-to-r from-[#00e5ff]/20 to-[#8b5cf6]/20 text-white border-[#00e5ff]/40 shadow-[0_0_20px_rgba(0,229,255,0.12)]'
                      : 'bg-white/[0.03] text-gray-400 border-white/[0.06] hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Grid of 9 Projects */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
                onClick={() => setSelected(project)}
                className="group relative rounded-3xl bg-[#0a0a1a] border border-white/[0.06] p-7 flex flex-col justify-between cursor-pointer hover:bg-white/[0.04] hover:border-white/[0.15] transition-all duration-400 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                      style={{
                        borderColor: `${project.accent}40`,
                        color: project.accent,
                        background: `${project.accent}10`,
                      }}
                    >
                      {project.category}
                    </span>
                    <span className="text-xs font-mono font-bold text-gray-600">
                      #{project.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-[#00e5ff] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-gray-400 leading-relaxed mb-5 line-clamp-3">
                    {project.overview}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                    Sample Data Demo
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider group-hover:gap-2 transition-all"
                    style={{ color: project.accent }}
                  >
                    Inspect Workflow
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Project Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0b0b1a] border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.85)] p-6 md:p-10 space-y-7"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span
                      className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                      style={{
                        borderColor: `${selected.accent}40`,
                        color: selected.accent,
                        background: `${selected.accent}12`,
                      }}
                    >
                      {selected.category}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/30 text-amber-300">
                      Practice Demo · Fictional Sample Data
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                    {selected.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="p-2.5 rounded-full border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Overview & Business Scenario */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#00e5ff] mb-2">
                    Overview
                  </h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {selected.overview}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#8b5cf6] mb-2">
                    Business Scenario
                  </h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {selected.scenario}
                  </p>
                </div>
              </div>

              {/* Accounting Workflow */}
              <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <ClipboardCheck size={16} className="text-[#00e5ff]" />
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                    Accounting Workflow
                  </h4>
                </div>
                <ol className="space-y-2.5">
                  {selected.workflow.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5"
                        style={{
                          background: `${selected.accent}20`,
                          color: selected.accent,
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Sample Data Table */}
              <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Table2 size={16} className="text-[#10b981]" />
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                    Sample Data Demonstration
                  </h4>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-gray-400 uppercase tracking-wider">
                        {selected.sampleHeaders.map((h) => (
                          <th key={h} className="py-2.5 pr-4 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.05] text-gray-200">
                      {selected.sampleRows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-white/[0.02]">
                          <td className="py-2.5 pr-4 font-mono font-semibold text-white">
                            {row.col1}
                          </td>
                          <td className="py-2.5 pr-4">{row.col2}</td>
                          <td className="py-2.5 pr-4 text-gray-400">{row.col3}</td>
                          <td className="py-2.5 pr-4 font-mono">{row.col4}</td>
                          <td className="py-2.5">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/[0.06] text-[#00e5ff]">
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Interactive Metrics / Checklist */}
              <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles size={16} className="text-[#f59e0b]" />
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                    {selected.interactiveNote}
                  </h4>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                  {selected.interactiveMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-white/[0.06] bg-[#060611]/70 p-3.5"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                        {m.label}
                      </p>
                      <p
                        className={`text-sm font-black ${
                          m.highlight ? 'text-[#00e5ff]' : 'text-white'
                        }`}
                      >
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>

                {selected.checklistItems && (
                  <div className="mt-4 pt-4 border-t border-white/10 space-y-2">
                    <p className="text-xs font-bold text-gray-400 mb-2">
                      Interactive Close Progress (
                      {Object.values(checkedItems).filter(Boolean).length}/
                      {selected.checklistItems.length} completed):
                    </p>
                    {selected.checklistItems.map((cItem, cIdx) => {
                      const done = !!checkedItems[cIdx]
                      return (
                        <button
                          key={cIdx}
                          type="button"
                          onClick={() => toggleChecklist(cIdx)}
                          className="w-full flex items-center gap-3 text-left text-xs p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.05] transition-colors"
                        >
                          {done ? (
                            <CheckSquare size={16} className="text-[#10b981] shrink-0" />
                          ) : (
                            <Square size={16} className="text-gray-500 shrink-0" />
                          )}
                          <span className={done ? 'line-through text-gray-500' : 'text-gray-200'}>
                            {cItem}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Key Learning Outcomes */}
              <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5">
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#10b981] mb-3">
                  Key Learning Outcomes
                </h4>
                <div className="space-y-2">
                  {selected.outcomes.map((out, oIdx) => (
                    <div key={oIdx} className="flex items-start gap-2.5 text-sm text-gray-300">
                      <CheckCircle2 size={15} className="text-[#10b981] shrink-0 mt-0.5" />
                      <span>{out}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
