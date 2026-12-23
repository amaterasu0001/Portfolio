import { motion } from 'motion/react'
import { VisualFrame } from './VisualFrame'

/**
 * Silent failures ÷ Oracle-1-passing patches, per agent.
 * Copied from the repository's 5_silent_failure_results/Results/rates_agent.csv.
 */
const rates = [
  { agent: 'Warp', silent: 91, passing: 354 },
  { agent: 'TRAE', silent: 82, passing: 353 },
  { agent: 'mini-SWE-agent', silent: 81, passing: 371 },
  { agent: 'Moatless', silent: 73, passing: 354 },
  { agent: 'OpenHands', silent: 53, passing: 359 },
]

/** 380 / 1,791, from the dataset README. */
const OVERALL = 380 / 1791
/** Axis ends at 30% so the bars use the width. */
const MAX = 0.3

const pct = (value: number) => `${(value * 100).toFixed(1)}%`

export function SilentFailureChart() {
  return (
    <VisualFrame caption="silent failure rate per agent · from Results/rates_agent.csv">
      <div className="w-full max-w-[30rem] rounded-xl border border-line bg-ink-850 p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="eyebrow text-faint">Pass the tests, still wrong</p>
          <p className="font-mono text-[0.6875rem] text-muted">SWE-bench Verified</p>
        </div>

        <ul className="mt-4 space-y-2.5">
          {rates.map((row, index) => {
            const rate = row.silent / row.passing
            return (
              <li key={row.agent} className="grid grid-cols-[6.75rem_1fr_3.75rem] items-center gap-x-3">
                <span className="truncate font-mono text-[0.6875rem] text-muted">{row.agent}</span>
                <span className="relative h-5 rounded-md bg-fg/[0.06]">
                  <motion.span
                    className="absolute inset-y-0 left-0 rounded-md bg-ember"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(rate / MAX) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.1 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  />
                  {/* The all-agent rate, as a dashed tick on every track */}
                  <span
                    className="absolute -inset-y-1 border-l border-dashed border-fg/60"
                    style={{ left: `${(OVERALL / MAX) * 100}%` }}
                    aria-hidden
                  />
                </span>
                <span className="text-right font-mono leading-none tabular-nums" title={`${row.silent} of ${row.passing} passing patches`}>
                  <span className="block text-[0.75rem] text-fg">{pct(rate)}</span>
                  <span className="mt-0.5 block text-[0.5625rem] text-faint">
                    {row.silent}/{row.passing}
                  </span>
                </span>
              </li>
            )
          })}
        </ul>

        <p className="mt-3 flex items-center gap-2 font-mono text-[0.625rem] text-muted">
          <span className="h-3 border-l border-dashed border-fg/60" aria-hidden />
          all five agents: {pct(OVERALL)} (380 of 1,791)
        </p>

        <p className="mt-4 border-t border-line pt-3 font-mono text-[0.6875rem] leading-relaxed text-muted">
          Risk model: logistic regression, AUROC <span className="text-fg">0.728</span> (95% CI 0.683–0.773)
        </p>
      </div>
    </VisualFrame>
  )
}
