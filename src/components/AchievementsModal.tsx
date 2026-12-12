import React, { useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, RotateCcw, X } from 'lucide-react';

interface AchievementItem {
  num: string;
  headline: string;
  detail: string;
  tag: string;
}

const ACHIEVEMENTS_TOP: AchievementItem[] = [
  {
    num: '01',
    headline: 'Second Prize Winner — Smart Move Hackathon 2026',
    detail: '24-Hour Innovation Challenge recognition for rapid AI & systems engineering.',
    tag: 'Hackathon',
  },
  {
    num: '02',
    headline: 'Top 20 among 250 builders — Google PromptWars 2026',
    detail: 'Ranked in the top tier among builders crafting AI-first workflows.',
    tag: 'AI Competition',
  },
  {
    num: '03',
    headline: 'Selected for KIT 24-Hour Internal Hackathon 2026',
    detail: 'Built and demonstrated multi-agent CX architecture under 24-hour constraints.',
    tag: 'Hackathon',
  },
  {
    num: '04',
    headline: 'National-Level Filmmaking Winner & Best Filmmaker Award 2024',
    detail: 'Awarded top national honors for visual storytelling and direction.',
    tag: 'Creative',
  },
  {
    num: '05',
    headline: 'Star Performer of the Year 2025–2026 — TDGMS Association',
    detail: 'Recognized for consistent excellence, leadership, and impact.',
    tag: 'Honor',
  },
];

const ACHIEVEMENTS_BOTTOM: AchievementItem[] = [
  {
    num: '06',
    headline: 'District-Level Academic Rank Holder — Honoured by the Chief Minister of Tamil Nadu',
    detail: 'Felicitated at the state stage for top district academic distinction.',
    tag: 'Academic',
  },
  {
    num: '07',
    headline: 'SGFI National-Level Hockey Player',
    detail: 'Represented at the School Games Federation of India national level.',
    tag: 'Athletics',
  },
  {
    num: '08',
    headline: 'AWS Certified Cloud Practitioner',
    detail: 'Validated foundational cloud architecture, security, and AWS services.',
    tag: 'Certification',
  },
  {
    num: '09',
    headline: 'Delivered AI solutions for 10+ brands and developed 15+ AI agents',
    detail: 'Production-focused automation pipelines, RAG systems, and custom agentic tools.',
    tag: 'Impact',
  },
];

interface AchievementsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PAPER_TEXTURE_STYLE: React.CSSProperties = {
  backgroundColor: '#f8f4ea',
  backgroundImage: [
    'radial-gradient(ellipse at 18% 12%, rgba(255,255,255,0.75) 0%, transparent 55%)',
    'radial-gradient(ellipse at 85% 88%, rgba(214,200,174,0.35) 0%, transparent 60%)',
    'repeating-linear-gradient(transparent 0 27px, rgba(58,86,148,0.085) 27px 28px)',
  ].join(', '),
};

const PAPER_BACK_STYLE: React.CSSProperties = {
  backgroundColor: '#efe9da',
  backgroundImage: [
    'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.45) 0%, rgba(196,181,152,0.28) 100%)',
    'repeating-linear-gradient(135deg, rgba(120,104,76,0.025) 0px 2px, transparent 2px 6px)',
  ].join(', '),
};

export const AchievementsModal: React.FC<AchievementsModalProps> = ({ isOpen, onClose }) => {
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  const renderRow = (item: AchievementItem) => (
    <li
      key={item.num}
      className="group relative flex items-start justify-between gap-4 py-2.5 sm:py-3 border-b border-[#1d2433]/[0.09] last:border-b-0"
    >
      <div className="flex items-start gap-3.5 min-w-0">
        <span className="mt-0.5 font-mono text-[11px] font-bold tracking-widest text-[#b91c1c]">
          {item.num}
        </span>
        <div className="space-y-0.5 min-w-0">
          <p className="font-serif text-[15px] sm:text-base font-semibold leading-snug text-[#1a202c]">
            {item.headline}
          </p>
          <p className="text-xs leading-relaxed text-[#2d3748]/70">{item.detail}</p>
        </div>
      </div>
      <span className="hidden sm:inline-flex shrink-0 rounded-full border border-[#1d2433]/15 bg-[#1d2433]/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#1d2433]/70">
        {item.tag}
      </span>
    </li>
  );

  const PaperGrainOverlay = () => {
    const filterId = useId();
    return (
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06] mix-blend-multiply"
      >
        <filter id={filterId}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
      </svg>
    );
  };

  const MarginRule = () => (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-4 sm:left-8 w-px bg-[#d90429]/15"
    />
  );

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="achievements-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          data-lenis-prevent
          className="fixed inset-0 z-[115] overflow-y-auto bg-black/82 backdrop-blur-md p-3 sm:p-6 md:p-10 flex items-start sm:items-center justify-center select-text"
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievements-paper-title"
        >
          {/* 3D Perspective Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl my-auto py-4"
            style={{ perspective: '2200px' }}
          >
            {/* Whole Letter Sheet Wrapper (subtle physical lift + tilt on arrival) */}
            <motion.div
              key={replayKey}
              initial={{ scale: 0.86, y: 36, rotateZ: -1.8, rotateX: 10, opacity: 0 }}
              animate={{ scale: 1, y: 0, rotateZ: 0, rotateX: 0, opacity: 1 }}
              exit={{
                scale: 0.86,
                y: 24,
                rotateZ: 1.4,
                opacity: 0,
                transition: { duration: 0.3, delay: 0.34, ease: [0.4, 0, 0.2, 1] },
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-[4px] shadow-[0_45px_110px_rgba(0,0,0,0.85),0_12px_30px_rgba(0,0,0,0.5)]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* 1. TOP FOLD FLAP (double-sided paper hinge, folded forward over center at -176deg) */}
              <motion.div
                initial={{ rotateX: -176 }}
                animate={{ rotateX: 0 }}
                exit={{
                  rotateX: -176,
                  transition: { duration: 0.42, delay: 0.16, ease: [0.4, 0, 0.2, 1] },
                }}
                transition={{
                  duration: 0.72,
                  delay: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  transformOrigin: 'bottom center',
                  transformStyle: 'preserve-3d',
                  position: 'relative',
                  zIndex: 3,
                }}
              >
                {/* FRONT FACE (Printed Header) */}
                <div
                  style={{ ...PAPER_TEXTURE_STYLE, backfaceVisibility: 'hidden' }}
                  className="relative overflow-hidden rounded-t-[4px] text-[#1a202c] pl-8 sm:pl-14 pr-6 sm:pr-10 pt-7 pb-6 border-b border-[#1d2433]/15"
                >
                  <PaperGrainOverlay />
                  <MarginRule />

                  {/* Realistic curled dog-ear top-right corner */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 h-10 w-10 z-20"
                    style={{
                      background:
                        'linear-gradient(225deg, rgba(12,12,12,0.95) 48%, #dfd6c3 50%, #f5f0e4 100%)',
                      boxShadow: '-3px 3px 8px rgba(29,36,51,0.16)',
                    }}
                  />

                  <div className="relative z-10 flex items-start justify-between gap-4 pr-6">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#1d2433]/60">
                        <Award className="h-3.5 w-3.5 text-[#b91c1c]" />
                        <span>Santhosh Kumar V · Record of Honors</span>
                      </div>
                      <h3
                        id="achievements-paper-title"
                        className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#111827]"
                      >
                        Achievements
                      </h3>
                      <p className="text-xs sm:text-sm text-[#2d3748]/75 max-w-xl">
                        Hackathons, national honors, certifications, athletics, and shipped AI impact.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#1d2433]/20 bg-[#1d2433]/[0.05] text-[#1d2433]/75 transition-colors hover:bg-[#1d2433] hover:text-[#f8f4ea]"
                      aria-label="Close achievements"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Dynamic crease fold occlusion shadow */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0.9 }}
                    animate={{ opacity: 0.18 }}
                    exit={{ opacity: 0.9 }}
                    transition={{ duration: 0.72, delay: 0.14 }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-[#2a1f10]/25 via-[#2a1f10]/10 to-transparent"
                  />
                </div>

                {/* BACK FACE (Blank cream reverse side of paper visible while unfolding) */}
                <div
                  aria-hidden="true"
                  style={{
                    ...PAPER_BACK_STYLE,
                    backfaceVisibility: 'hidden',
                    transform: 'rotateX(180deg)',
                  }}
                  className="absolute inset-0 overflow-hidden rounded-b-[4px] border border-[#1d2433]/10 flex items-center justify-center"
                >
                  <PaperGrainOverlay />
                  <div className="flex flex-col items-center gap-1.5 opacity-40">
                    <span className="h-9 w-9 rounded-full border-2 border-[#b91c1c]/60 flex items-center justify-center font-serif text-xs font-bold text-[#b91c1c]">
                      SK
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-[#1d2433]">
                      Archival Folio
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* 2. CENTER ANCHOR PANEL (Items 01 - 05) */}
              <div
                style={{
                  ...PAPER_TEXTURE_STYLE,
                  position: 'relative',
                  zIndex: 1,
                }}
                className="relative overflow-hidden text-[#1a202c] pl-8 sm:pl-14 pr-6 sm:pr-10 py-3 border-b border-[#1d2433]/15"
              >
                <PaperGrainOverlay />
                <MarginRule />

                {/* Top crease shadow cast by top flap as it unfolds */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0.15 }}
                  exit={{ opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.14 }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#241a0d]/25 to-transparent"
                />

                <ul className="relative z-10">{ACHIEVEMENTS_TOP.map(renderRow)}</ul>

                {/* Bottom crease shadow cast by bottom flap as it unfolds */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0.15 }}
                  exit={{ opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.36 }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#241a0d]/25 to-transparent"
                />
              </div>

              {/* 3. BOTTOM FOLD FLAP (double-sided paper hinge, folded up over center at +174deg) */}
              <motion.div
                initial={{ rotateX: 174 }}
                animate={{ rotateX: 0 }}
                exit={{
                  rotateX: 174,
                  transition: { duration: 0.42, delay: 0, ease: [0.4, 0, 0.2, 1] },
                }}
                transition={{
                  duration: 0.75,
                  delay: 0.36,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                  position: 'relative',
                  zIndex: 2,
                }}
              >
                {/* FRONT FACE (Items 06 - 09 + Wax Seal & Signature) */}
                <div
                  style={{ ...PAPER_TEXTURE_STYLE, backfaceVisibility: 'hidden' }}
                  className="relative overflow-hidden rounded-b-[4px] text-[#1a202c] pl-8 sm:pl-14 pr-6 sm:pr-10 pt-3 pb-7"
                >
                  <PaperGrainOverlay />
                  <MarginRule />

                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0.9 }}
                    animate={{ opacity: 0.18 }}
                    exit={{ opacity: 0.9 }}
                    transition={{ duration: 0.75, delay: 0.36 }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-[#2a1f10]/25 via-[#2a1f10]/10 to-transparent"
                  />

                  <ul className="relative z-10">{ACHIEVEMENTS_BOTTOM.map(renderRow)}</ul>

                  <div className="relative z-10 mt-6 pt-4 border-t border-[#1d2433]/15 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      {/* Wax / Embossed Seal */}
                      <div
                        aria-hidden="true"
                        className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#7f1d1d]/40 bg-[radial-gradient(circle_at_35%_30%,#ef4444_0%,#b91c1c_55%,#7f1d1d_100%)] text-[10px] font-serif font-bold tracking-wider text-[#fef2f2] shadow-[inset_0_2px_4px_rgba(255,255,255,0.35),0_3px_8px_rgba(127,29,29,0.4)] -rotate-6"
                      >
                        SK
                      </div>
                      <div className="flex flex-col">
                        <span className="font-serif italic text-sm font-semibold text-[#1a202c]">
                          Santhosh Kumar V
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#1d2433]/55">
                          2024 – 2026 Verified Record
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setReplayKey((k) => k + 1)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#1d2433]/20 bg-[#1d2433]/[0.04] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-widest text-[#1d2433]/80 transition-colors hover:bg-[#1d2433]/10"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Replay Fold</span>
                      </button>

                      <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full bg-[#1a202c] px-5 py-2 text-[11px] font-semibold uppercase tracking-widest text-[#f8f4ea] shadow-md transition-transform hover:-translate-y-0.5 active:translate-y-0"
                      >
                        Fold &amp; Close
                      </button>
                    </div>
                  </div>
                </div>

                {/* BACK FACE (Blank cream reverse side of paper visible while unfolding) */}
                <div
                  aria-hidden="true"
                  style={{
                    ...PAPER_BACK_STYLE,
                    backfaceVisibility: 'hidden',
                    transform: 'rotateX(180deg)',
                  }}
                  className="absolute inset-0 overflow-hidden rounded-t-[4px] border border-[#1d2433]/10"
                >
                  <PaperGrainOverlay />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
