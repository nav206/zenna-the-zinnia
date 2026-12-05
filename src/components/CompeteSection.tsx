import { motion, useReducedMotion } from 'motion/react'
import type { ApiPlant, ApiUser } from '../lib/api'

/** Real-world care clock starts on the encore-bloom week in the diary. */
const IRL_CARE_START = '2026-10-26'

function daysUnderCareSince(isoDate: string): number {
  const start = new Date(`${isoDate}T00:00:00`)
  const now = new Date()
  const startUtc = Date.UTC(
    start.getFullYear(),
    start.getMonth(),
    start.getDate(),
  )
  const nowUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  const diff = Math.floor((nowUtc - startUtc) / 86_400_000)
  // Inclusive: Oct 26 counts as day 1 under care.
  return Math.max(0, diff + 1)
}

type CompeteSectionProps = {
  user: ApiUser | null
  globalPlant: ApiPlant | null
  personalPlant: ApiPlant | null
  onCompete: () => void
}

export function CompeteSection({
  user,
  globalPlant,
  personalPlant,
  onCompete,
}: CompeteSectionProps) {
  const reduceMotion = useReducedMotion()
  const irlDays = daysUnderCareSince(IRL_CARE_START)
  const personalCare = personalPlant?.totalCare ?? 0

  const rows = [
    {
      id: 'irl',
      label: 'IRL',
      detail: 'days under my care',
      score: String(irlDays),
      accent: 'petal' as const,
    },
    {
      id: 'global',
      label: 'Global Zenna',
      detail: 'total care moments',
      score: globalPlant ? String(globalPlant.totalCare) : '—',
      accent: 'leaf' as const,
    },
    {
      id: 'you',
      label: 'My Zenna',
      detail: user ? 'care moments' : 'not signed in yet',
      score: user ? String(personalCare) : '—',
      accent: 'sun' as const,
    },
  ]

  return (
    <section
      className="chapter chapter--compete"
      id="compete"
      aria-labelledby="compete-title"
    >
      <div className="chapter__inner">
        <p className="eyebrow">Compete</p>
        <h2 id="compete-title">Pick your own adventure</h2>
        <div className="section-lede compete-lede">
          <p>
            Grow your very own plant: name it, tame it, witness it grow, and{' '}
            <strong>compete</strong> against me and my IRL Zenna{' '}
            <span className="compete-lede__note">(requires email sign-in)</span>.
          </p>
          <p>
            Or simply interact with Global Zenna — a shared plot that is the sum
            of every visitor on this page.
          </p>
          <p className="compete-lede__ps">
            P.S. Your personal care contributes to global statistics as well.
          </p>
        </div>

        <ul className="compete-grid" role="list">
          {rows.map((row, index) => (
            <motion.li
              key={row.id}
              className={`compete-card compete-card--${row.accent}`}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.55,
                delay: reduceMotion ? 0 : index * 0.06,
              }}
            >
              <span className="compete-card__label">{row.label}</span>
              <strong className="compete-card__score">{row.score}</strong>
              <span className="compete-card__detail">{row.detail}</span>
            </motion.li>
          ))}
        </ul>

        <div className="compete-cta">
          <button type="button" className="cta cta--primary" onClick={onCompete}>
            Compete against me
          </button>
          <p>
            Jump to Tend — care for Global Zenna, or sign in and grow yours.
          </p>
        </div>
      </div>
    </section>
  )
}
