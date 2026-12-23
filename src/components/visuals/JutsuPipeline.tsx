import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import { VisualFrame } from './VisualFrame'

/** The twelve signs, in the order of the repository's backend/config/signs.json. */
const signs = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Ram', 'Monkey', 'Bird', 'Dog', 'Boar']

/** Fireball Jutsu, as defined in backend/config/jutsu.json. */
const fireball = ['Tiger', 'Snake', 'Ram']

/** The recognition path from the README, one line per stage. */
const pipeline = [
  { where: 'browser', what: 'MediaPipe · 2 hands × 21 landmarks' },
  { where: 'POST /api/predict', what: '~2 KB of coordinates, ~11 req/s' },
  { where: 'recogniser', what: 'pose templates · calibration · RF' },
  { where: 'gate + stabiliser', what: 'confidence, margin, 0.3 s hold' },
  { where: 'sequence engine', what: 'scoring · history · achievements' },
]

export function JutsuPipeline() {
  return (
    <VisualFrame caption="signs, a jutsu and the recognition path · from the repo’s config and README">
      <div className="@container w-full max-w-[30rem]">
        <div className="grid gap-3 @md:grid-cols-[0.9fr_1.1fr]">
          <div className="min-w-0 rounded-xl border border-line bg-ink-850 p-4">
            <p className="eyebrow text-faint">12 hand signs</p>
            <ul className="mt-3 grid grid-cols-3 gap-1.5">
              {signs.map((sign) => {
                const step = fireball.indexOf(sign)
                return (
                  <li
                    key={sign}
                    className={cn(
                      'relative rounded-lg border px-2 py-1.5 text-center font-mono text-[0.6875rem]',
                      step >= 0 ? 'border-ember/40 bg-ember/10 text-ember' : 'border-line text-muted',
                    )}
                  >
                    {sign}
                    {step >= 0 && (
                      <span className="absolute -right-1 -top-1.5 inline-flex size-4 items-center justify-center rounded-full bg-ember font-mono text-[0.5625rem] text-paper">
                        {step + 1}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
            <p className="mt-3 flex flex-wrap items-center gap-1 font-mono text-[0.6875rem] text-fg">
              {fireball.map((sign, index) => (
                <span key={sign} className="inline-flex items-center gap-1">
                  {index > 0 && <ChevronRight className="size-3 text-faint" aria-hidden />}
                  {sign}
                </span>
              ))}
              <span className="ml-1 text-ember">= Fireball</span>
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-line bg-ink-850 p-4">
            <p className="eyebrow text-faint">One frame</p>
            <ol className="mt-3 space-y-2">
              {pipeline.map((stage, index) => (
                <li key={stage.where} className="flex items-start gap-2.5">
                  <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-line-strong font-mono text-[0.6875rem] text-muted">
                    {index + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[0.6875rem] text-faint">{stage.where}</span>
                    <span className="block font-mono text-[0.72rem] leading-snug text-fg [overflow-wrap:anywhere]">
                      {stage.what}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </VisualFrame>
  )
}
