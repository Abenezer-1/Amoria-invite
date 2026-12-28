import { motion } from 'framer-motion';
import type { EventType, OpeningEffect, ThemeSettings } from '@/types/wedding';

interface OpeningTransitionOverlayProps {
  effect: OpeningEffect;
  eventType: EventType;
  theme: ThemeSettings;
  isDark: boolean;
  onComplete: () => void;
}

const BURST_PARTICLES = Array.from({ length: 24 }, (_, i) => {
  const angle = (i / 24) * Math.PI * 2;
  const distance = 140 + (i % 4) * 75;
  return {
    id: i,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    size: 8 + (i % 3) * 5,
    rotate: (i % 2 === 0 ? 1 : -1) * (90 + i * 15),
  };
});

function DecoratedWeddingCarSvg({
  primaryColor,
  secondaryColor,
  isBirthday,
}: {
  primaryColor: string;
  secondaryColor: string;
  isBirthday: boolean;
}) {
  return (
    <svg
      viewBox="0 0 280 120"
      className="w-64 sm:w-80 h-auto drop-shadow-2xl"
      fill="none"
      aria-hidden="true"
    >
      {/* Trailing celebration ribbons / balloons */}
      <path
        d="M28 74C16 68 8 76 2 70M32 82C18 82 10 90 3 86"
        stroke={primaryColor}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {isBirthday ? (
        <>
          <circle cx="14" cy="40" r="10" fill={primaryColor} fillOpacity="0.9" />
          <circle cx="28" cy="28" r="9" fill={secondaryColor} fillOpacity="0.9" />
          <path d="M14 50L34 74M28 37L38 72" stroke="#d4af37" strokeWidth="1.4" />
        </>
      ) : (
        <>
          <path
            d="M14 54C10 49 3 50 3 56C3 61 14 68 14 68C14 68 25 61 25 56C25 50 18 49 14 54Z"
            fill={primaryColor}
          />
          <path
            d="M32 38C29 35 24 36 24 40C24 43 32 48 32 48C32 48 40 43 40 40C40 36 35 35 32 38Z"
            fill={secondaryColor}
          />
        </>
      )}

      {/* Car body */}
      <path
        d="M42 84H246C253 84 258 78 258 72V64C258 58 252 54 244 53L210 49L184 26C179 22 172 20 165 20H102C94 20 86 24 81 30L62 52L46 55C39 56 35 61 35 68V74C35 80 38 84 42 84Z"
        fill="#fffaf3"
        stroke={primaryColor}
        strokeWidth="3"
      />
      {/* Windows */}
      <path
        d="M90 50L104 28H142V50H90Z"
        fill="#e7dfd3"
        stroke={primaryColor}
        strokeWidth="1.8"
      />
      <path
        d="M150 50V28H171C175 28 179 30 182 33L198 50H150Z"
        fill="#e7dfd3"
        stroke={primaryColor}
        strokeWidth="1.8"
      />
      {/* Hood floral garland */}
      <path
        d="M198 52C212 58 228 58 242 54"
        stroke="#2f6f4e"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="206" cy="54" r="4.5" fill={primaryColor} />
      <circle cx="220" cy="56" r="5" fill={secondaryColor} />
      <circle cx="234" cy="55" r="4.2" fill={primaryColor} />
      {/* Ribbon across door */}
      <path d="M56 66H246" stroke={primaryColor} strokeWidth="2.2" strokeOpacity="0.6" />
      {/* Headlight */}
      <ellipse cx="253" cy="64" rx="4" ry="5" fill="#fde68a" />
      {/* Wheels */}
      <circle cx="88" cy="86" r="16" fill="#292524" />
      <circle cx="88" cy="86" r="7" fill="#e7e5e4" />
      <circle cx="208" cy="86" r="16" fill="#292524" />
      <circle cx="208" cy="86" r="7" fill="#e7e5e4" />
    </svg>
  );
}

export function OpeningTransitionOverlay({
  effect,
  eventType,
  theme,
  isDark,
  onComplete,
}: OpeningTransitionOverlayProps) {
  const isBirthday = eventType === 'birthday';

  if (effect === 'wedding-car') {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
        aria-hidden="true"
      >
        {/* Soft veil that wipes away from left to right behind the car */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: '105%' }}
          transition={{ duration: 1.35, ease: [0.65, 0, 0.35, 1] }}
          onAnimationComplete={onComplete}
          className="absolute inset-0"
          style={{
            background: isDark
              ? `linear-gradient(90deg, ${theme.backgroundColor} 0%, ${theme.surfaceColor} 100%)`
              : `linear-gradient(90deg, ${theme.backgroundColor} 0%, #fffdf9 100%)`,
            borderLeft: `4px solid ${theme.primaryColor}`,
          }}
        />

        {/* Decorated Wedding / Celebration Car driving across */}
        <motion.div
          initial={{ x: '-35vw', y: '-50%' }}
          animate={{ x: '115vw', y: '-50%' }}
          transition={{ duration: 1.35, ease: [0.45, 0.05, 0.55, 0.95] }}
          className="absolute top-1/2 left-0 flex items-center gap-3"
        >
          <DecoratedWeddingCarSvg
            primaryColor={theme.primaryColor}
            secondaryColor={theme.secondaryColor}
            isBirthday={isBirthday}
          />
        </motion.div>
      </div>
    );
  }

  if (effect === 'card-burst') {
    return (
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.15, ease: 'easeOut' }}
        onAnimationComplete={onComplete}
        className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        {/* Expanding golden flash ring */}
        <motion.div
          initial={{ scale: 0.25, opacity: 0.95 }}
          animate={{ scale: 3.4, opacity: 0 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="absolute h-48 w-48 rounded-full border-4"
          style={{
            borderColor: theme.primaryColor,
            boxShadow: `0 0 80px ${theme.primaryColor}90`,
          }}
        />

        {/* Radial burst particles */}
        {BURST_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
            animate={{
              x: p.x,
              y: p.y,
              scale: [0.4, 1.3, 0.6],
              opacity: [1, 1, 0],
              rotate: p.rotate,
            }}
            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              backgroundColor:
                p.id % 3 === 0
                  ? '#f5dc93'
                  : p.id % 3 === 1
                    ? theme.primaryColor
                    : theme.secondaryColor,
              boxShadow: `0 0 12px ${theme.primaryColor}85`,
            }}
          />
        ))}
      </motion.div>
    );
  }

  if (effect === 'envelope-fold') {
    return (
      <motion.div
        initial={{ opacity: 0.95, scale: 0.94, rotateX: 16 }}
        animate={{ opacity: 0, scale: 1.12, rotateX: 0 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        onAnimationComplete={onComplete}
        className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${theme.primaryColor}35 0%, ${theme.backgroundColor}ee 65%)`,
          perspective: '1000px',
        }}
        aria-hidden="true"
      />
    );
  }

  // Default: 'curtain-reveal' — Luxurious left & right curtains sweeping open
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[60] flex overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: '-102%' }}
        transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
        onAnimationComplete={onComplete}
        className="relative h-full w-1/2 shadow-2xl"
        style={{
          background: isDark
            ? `repeating-linear-gradient(90deg, ${theme.backgroundColor} 0px, ${theme.surfaceColor} 38px, ${theme.backgroundColor} 76px)`
            : `repeating-linear-gradient(90deg, ${theme.backgroundColor} 0px, ${theme.surfaceColor} 38px, ${theme.backgroundColor} 76px)`,
          borderRight: `3px solid ${theme.primaryColor}`,
          boxShadow: `10px 0 40px ${theme.primaryColor}35`,
        }}
      />
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: '102%' }}
        transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
        className="relative h-full w-1/2 shadow-2xl"
        style={{
          background: isDark
            ? `repeating-linear-gradient(90deg, ${theme.backgroundColor} 0px, ${theme.surfaceColor} 38px, ${theme.backgroundColor} 76px)`
            : `repeating-linear-gradient(90deg, ${theme.backgroundColor} 0px, ${theme.surfaceColor} 38px, ${theme.backgroundColor} 76px)`,
          borderLeft: `3px solid ${theme.primaryColor}`,
          boxShadow: `-10px 0 40px ${theme.primaryColor}35`,
        }}
      />
    </div>
  );
}
