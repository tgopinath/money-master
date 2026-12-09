import { motion } from 'motion/react';
import type { Challenge, ChallengeStatus } from '../lib/challenges';
import { say, speakable } from '../lib/sound';
import { KidButton } from './ui';

interface Props {
  challenge: Challenge;
  index: number;
  status: ChallengeStatus | null;
  completed: string[];
  onPrev(): void;
  onNext(): void;
}

export function ChallengeCard({ challenge, index, status, completed, onPrev, onNext }: Props) {
  // visual only: a soft wobble when the table has gone over the target
  const tooMuch = !!status && !status.done && /too much/i.test(status.message);
  return (
    <motion.div
      initial={{ opacity: 0, y: -10, height: 0 }}
      animate={{ opacity: 1, y: 0, height: 'auto' }}
      exit={{ opacity: 0, y: -10, height: 0 }}
      className="shrink-0 overflow-hidden"
    >
      <div
        key={`${challenge.id}:${tooMuch ? status?.message : ''}`}
        data-state={status?.done ? 'done' : undefined}
        className={`mm-challenge-ring rounded-3xl p-[3px] shadow-md transition-shadow ${tooMuch ? 'mm-wobble' : ''}`}
      >
        <div className={`flex items-center gap-3 rounded-[21px] px-3 py-2.5 transition-colors duration-300 sm:px-4 ${status?.done ? 'bg-gradient-to-r from-mint-50 to-white' : 'bg-white'}`}>
          <motion.span
            key={`${challenge.id}:${status?.done ? 'done' : ''}`}
            initial={status?.done ? { scale: 0.6, y: 0 } : { scale: 0, rotate: -30 }}
            animate={status?.done ? { scale: [0.6, 1.35, 1], y: [0, -10, 0] } : { scale: 1, rotate: 0 }}
            transition={status?.done ? { duration: 0.55, ease: 'easeOut' } : { type: 'spring', stiffness: 400, damping: 14 }}
            className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-b from-violet-50 to-fuchsia-100 text-3xl shadow-[inset_0_-3px_0_rgba(139,92,246,0.15)]"
          >
            {challenge.emoji}
          </motion.span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-violet-600">
              Challenge {index + 1}
              {completed.includes(challenge.id) && <span className="normal-case">✅ solved</span>}
              <span className="ml-auto whitespace-nowrap rounded-full bg-gradient-to-b from-amber-100 to-amber-200 px-2 py-0.5 normal-case text-amber-700 shadow-[inset_0_-2px_0_rgba(180,120,0,0.15)]">⭐ {completed.length}</span>
            </div>
            <div className="flex items-start gap-2">
              <h3 className="text-xl font-extrabold leading-tight text-ink sm:text-2xl">{challenge.title}</h3>
              <button
                type="button"
                aria-label="Read the challenge aloud"
                onClick={() => say(speakable(`${challenge.title}. ${status?.message ?? challenge.hint}`))}
                className="grid size-9 shrink-0 place-items-center rounded-full bg-violet-500 text-lg text-white shadow-sm transition hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-300"
              >
                🔊
              </button>
            </div>
            <p className={`text-sm font-bold sm:text-base ${status?.done ? 'text-mint-700' : 'text-ink/60'}`}>
              {status?.done ? '✅ ' : '💡 '}
              {status?.message ?? challenge.hint}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-1.5 sm:flex-row">
            <KidButton aria-label="Previous challenge" className="!px-3 !py-1.5" onClick={onPrev} disabled={index === 0}>
              ◀
            </KidButton>
            <KidButton aria-label="Next challenge" className="!px-3 !py-1.5" onClick={onNext}>
              ▶
            </KidButton>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
