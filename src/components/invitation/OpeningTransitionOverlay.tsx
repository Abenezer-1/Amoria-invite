import { motion } from 'framer-motion';
import type { EventType, OpeningEffect, ThemeSettings } from '@/types/wedding';

interface OpeningTransitionOverlayProps {
  effect: OpeningEffect;
  eventType: EventType;
  theme: ThemeSettings;
  isDark: boolean;
  onComplete: () => void;
}

const BURST_PARTICLES = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2;
  const distance = 150 + (i % 4) * 80;
  return {
    id: i,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    size: 8 + (i % 3) * 5,
    rotate: (i % 2 === 0 ? 1 : -1) * (90 + i * 18),
  };
});

const BUTTERFLY_WAVE = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  top: 6 + ((i * 19) % 86),
  delay: (i % 6) * 0.08,
  size: 20 + (i % 4) * 7,
  yDrift: (i % 2 === 0 ? -1 : 1) * (24 + (i % 3) * 18),
}));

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
      viewBox="0 0 310 124"
      className="w-72 sm:w-96 h-auto drop-shadow-2xl"
      fill="none"
      aria-hidden="true"
    >
      {/* Headlight beam */}
      <path d="M256 60L308 42V86L256 70Z" fill="#fde68a" fillOpacity="0.32" />

      {/* Trailing celebration ribbons / hearts / balloons */}
      <path
        d="M28 74C16 68 8 76 2 70M32 82C18 82 10 90 3 86"
        stroke={primaryColor}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {isBirthday ? (
        <>
          <circle cx="14" cy="40" r="10" fill={primaryColor} fillOpacity="0.92" />
          <circle cx="28" cy="26" r="9" fill={secondaryColor} fillOpacity="0.92" />
          <circle cx="8" cy="22" r="7" fill="#f59e0b" fillOpacity="0.9" />
          <path d="M14 50L34 74M28 35L38 72M8 29L32 72" stroke="#d4af37" strokeWidth="1.4" />
        </>
      ) : (
        <>
          <path
            d="M14 54C10 49 3 50 3 56C3 61 14 68 14 68C14 68 25 61 25 56C25 50 18 49 14 54Z"
            fill={primaryColor}
          />
          <path
            d="M32 36C29 33 24 34 24 38C24 41 32 46 32 46C32 46 40 41 40 38C40 34 35 33 32 36Z"
            fill={secondaryColor}
          />
          <path
            d="M18 24C16 22 12 22.5 12 25.5C12 28 18 32 18 32C18 32 24 28 24 25.5C24 22.5 20 22 18 24Z"
            fill="#f5dc93"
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
      <path d="M90 50L104 28H142V50H90Z" fill="#e7dfd3" stroke={primaryColor} strokeWidth="1.8" />
      <path
        d="M150 50V28H171C175 28 179 30 182 33L198 50H150Z"
        fill="#e7dfd3"
        stroke={primaryColor}
        strokeWidth="1.8"
      />
      {/* Hood floral garland */}
      <path d="M198 52C212 58 228 58 242 54" stroke="#2f6f4e" strokeWidth="3" strokeLinecap="round" />
      <circle cx="206" cy="54" r="4.5" fill={primaryColor} />
      <circle cx="220" cy="56" r="5" fill={secondaryColor} />
      <circle cx="234" cy="55" r="4.2" fill={primaryColor} />
      {/* Ribbon across door */}
      <path d="M56 66H246" stroke={primaryColor} strokeWidth="2.2" strokeOpacity="0.65" />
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

function ButterflyIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="amoria-butterfly-wing"
      aria-hidden="true"
    >
      <path
        d="M12 11C10.4 6.5 5.8 4 3.5 6.2C1.7 8 3 12 6.5 13C4 14.2 3.2 17.5 5.2 19C7.3 20.5 10.5 17.8 12 14.5C13.5 17.8 16.7 20.5 18.8 19C20.8 17.5 20 14.2 17.5 13C21 12 22.3 8 20.5 6.2C18.2 4 13.6 6.5 12 11Z"
        fill={color}
        fillOpacity="0.92"
      />
      <path d="M12 7V17" stroke="#fff8dc" strokeOpacity="0.65" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

function SacredCrossSvg({
  primaryColor,
  secondaryColor,
}: {
  primaryColor: string;
  secondaryColor: string;
}) {
  return (
    <svg viewBox="0 0 180 220" className="w-36 sm:w-44 h-auto drop-shadow-2xl" fill="none" aria-hidden="true">
      {/* Radiant halo ring */}
      <circle cx="90" cy="94" r="66" stroke={primaryColor} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 5" />
      <circle cx="90" cy="94" r="50" fill={primaryColor} fillOpacity="0.12" />
      {/* Halo rays */}
      <path
        d="M90 12V28M90 160V176M14 94H30M150 94H166M36 40L48 52M132 136L144 148M144 40L132 52M48 136L36 148"
        stroke="#f5dc93"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />
      {/* Ethiopian / Christian Ornate Cross */}
      <path
        d="M90 36V166M42 86H138"
        stroke={primaryColor}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M90 36V166M42 86H138"
        stroke="#fff3c4"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      {/* Cross terminal trefoils / finials */}
      <circle cx="90" cy="34" r="8" fill={primaryColor} stroke="#fff3c4" strokeWidth="1.5" />
      <circle cx="90" cy="168" r="8" fill={primaryColor} stroke="#fff3c4" strokeWidth="1.5" />
      <circle cx="40" cy="86" r="8" fill={primaryColor} stroke="#fff3c4" strokeWidth="1.5" />
      <circle cx="140" cy="86" r="8" fill={primaryColor} stroke="#fff3c4" strokeWidth="1.5" />
      {/* Center diamond */}
      <rect
        x="78"
        y="74"
        width="24"
        height="24"
        transform="rotate(45 90 86)"
        fill={secondaryColor}
        stroke="#fff3c4"
        strokeWidth="2"
      />
      {/* Peaceful dove & olive leaves beneath */}
      <path
        d="M52 190C64 180 76 182 86 192C74 198 62 198 52 190Z"
        fill="#4a6b53"
        fillOpacity="0.85"
      />
      <path
        d="M128 190C116 180 104 182 94 192C106 198 118 198 128 190Z"
        fill="#4a6b53"
        fillOpacity="0.85"
      />
    </svg>
  );
}

function OrthodoxChurchSvg({
  primaryColor,
  secondaryColor,
}: {
  primaryColor: string;
  secondaryColor: string;
}) {
  return (
    <svg
      viewBox="0 0 260 250"
      className="w-60 sm:w-72 h-auto drop-shadow-2xl"
      fill="none"
      aria-hidden="true"
    >
      {/* Golden aura behind church dome */}
      <circle cx="130" cy="86" r="72" fill={primaryColor} fillOpacity="0.16" />

      {/* Top Ethiopian Cross finial */}
      <path d="M130 10V40M118 22H142" stroke={primaryColor} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="130" cy="10" r="2.6" fill="#fff3c4" />
      <circle cx="118" cy="22" r="2.4" fill="#fff3c4" />
      <circle cx="142" cy="22" r="2.4" fill="#fff3c4" />

      {/* Traditional Ethiopian Orthodox Conical / Octagonal Dome */}
      <path
        d="M130 38L52 96H208L130 38Z"
        fill={secondaryColor}
        stroke={primaryColor}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M130 38L94 96M130 38L166 96M130 38V96" stroke={primaryColor} strokeWidth="1.5" strokeOpacity="0.55" />

      {/* Upper clerestory band */}
      <rect x="64" y="96" width="132" height="16" fill={primaryColor} fillOpacity="0.22" stroke={primaryColor} strokeWidth="2" />

      {/* Main Church Sanctuary Wall */}
      <rect
        x="56"
        y="112"
        width="148"
        height="108"
        rx="4"
        fill="#fffaf0"
        stroke={primaryColor}
        strokeWidth="2.8"
      />

      {/* Side Arched Windows */}
      <path
        d="M74 166V138C74 131 80 126 87 126C94 126 100 131 100 138V166H74Z"
        fill="#fde68a"
        fillOpacity="0.55"
        stroke={primaryColor}
        strokeWidth="2"
      />
      <path d="M87 132V160M79 144H95" stroke={primaryColor} strokeWidth="1.4" />

      <path
        d="M160 166V138C160 131 166 126 173 126C180 126 186 131 186 138V166H160Z"
        fill="#fde68a"
        fillOpacity="0.55"
        stroke={primaryColor}
        strokeWidth="2"
      />
      <path d="M173 132V160M165 144H181" stroke={primaryColor} strokeWidth="1.4" />

      {/* Central Sanctuary Archway */}
      <path
        d="M108 220V154C108 140 118 130 130 130C142 130 152 140 152 154V220H108Z"
        fill="#fff3c4"
        stroke={primaryColor}
        strokeWidth="2.6"
      />

      {/* Stone Steps */}
      <rect x="44" y="220" width="172" height="10" rx="2" fill={primaryColor} fillOpacity="0.35" stroke={primaryColor} strokeWidth="1.8" />
      <rect x="34" y="230" width="192" height="10" rx="2" fill={primaryColor} fillOpacity="0.5" stroke={primaryColor} strokeWidth="1.8" />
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
      <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: '106%' }}
          transition={{ duration: 1.45, ease: [0.65, 0, 0.35, 1] }}
          onAnimationComplete={onComplete}
          className="absolute inset-0"
          style={{
            background: isDark
              ? `linear-gradient(90deg, ${theme.backgroundColor} 0%, ${theme.surfaceColor} 100%)`
              : `linear-gradient(90deg, ${theme.backgroundColor} 0%, #fffdf9 100%)`,
            borderLeft: `4px solid ${theme.primaryColor}`,
          }}
        />
        <motion.div
          initial={{ x: '-38vw', y: '-50%' }}
          animate={{ x: '115vw', y: '-50%' }}
          transition={{ duration: 1.45, ease: [0.45, 0.05, 0.55, 0.95] }}
          className="absolute top-1/2 left-0 flex items-center"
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
        transition={{ duration: 1.25, ease: 'easeOut' }}
        onAnimationComplete={onComplete}
        className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          initial={{ scale: 0.2, opacity: 0.95 }}
          animate={{ scale: 3.6, opacity: 0 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="absolute h-48 w-48 rounded-full border-4"
          style={{
            borderColor: theme.primaryColor,
            boxShadow: `0 0 90px ${theme.primaryColor}95`,
          }}
        />
        <motion.div
          initial={{ scale: 0.15, opacity: 0.8 }}
          animate={{ scale: 2.6, opacity: 0 }}
          transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute h-36 w-36 rounded-full border-2"
          style={{ borderColor: '#f5dc93' }}
        />

        {BURST_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            initial={{ x: 0, y: 0, scale: 0.25, opacity: 1, rotate: 0 }}
            animate={{
              x: p.x,
              y: p.y,
              scale: [0.4, 1.35, 0.55],
              opacity: [1, 1, 0],
              rotate: p.rotate,
            }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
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
              boxShadow: `0 0 14px ${theme.primaryColor}90`,
            }}
          />
        ))}
      </motion.div>
    );
  }

  if (effect === 'envelope-fold') {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center overflow-hidden"
        style={{ perspective: '1200px' }}
        aria-hidden="true"
      >
        <motion.div
          initial={{ rotateX: 0, opacity: 0.98 }}
          animate={{ rotateX: 115, opacity: 0 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={onComplete}
          className="absolute inset-0 origin-top shadow-2xl"
          style={{
            background: `linear-gradient(180deg, ${theme.surfaceColor} 0%, ${theme.backgroundColor} 100%)`,
            borderBottom: `4px solid ${theme.primaryColor}`,
          }}
        />
      </div>
    );
  }

  if (effect === 'floral-gate') {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-[60] flex overflow-hidden"
        style={{ perspective: '1400px' }}
        aria-hidden="true"
      >
        <motion.div
          initial={{ rotateY: 0, opacity: 1 }}
          animate={{ rotateY: -102, opacity: 0 }}
          transition={{ duration: 1.35, ease: [0.65, 0, 0.35, 1] }}
          onAnimationComplete={onComplete}
          className="h-full w-1/2 origin-left border-r-4 flex items-center justify-end pr-4 sm:pr-8 shadow-2xl"
          style={{
            background: isDark
              ? `linear-gradient(135deg, ${theme.backgroundColor} 0%, ${theme.surfaceColor} 100%)`
              : `linear-gradient(135deg, ${theme.surfaceColor} 0%, ${theme.backgroundColor} 100%)`,
            borderColor: theme.primaryColor,
          }}
        >
          <div
            className="h-3/5 w-16 sm:w-28 rounded-l-full border-2 border-r-0 opacity-65"
            style={{ borderColor: theme.primaryColor }}
          />
        </motion.div>
        <motion.div
          initial={{ rotateY: 0, opacity: 1 }}
          animate={{ rotateY: 102, opacity: 0 }}
          transition={{ duration: 1.35, ease: [0.65, 0, 0.35, 1] }}
          className="h-full w-1/2 origin-right border-l-4 flex items-center justify-start pl-4 sm:pl-8 shadow-2xl"
          style={{
            background: isDark
              ? `linear-gradient(225deg, ${theme.backgroundColor} 0%, ${theme.surfaceColor} 100%)`
              : `linear-gradient(225deg, ${theme.surfaceColor} 0%, ${theme.backgroundColor} 100%)`,
            borderColor: theme.primaryColor,
          }}
        >
          <div
            className="h-3/5 w-16 sm:w-28 rounded-r-full border-2 border-l-0 opacity-65"
            style={{ borderColor: theme.primaryColor }}
          />
        </motion.div>
      </div>
    );
  }

  if (effect === 'butterfly-swarm') {
    return (
      <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
        <motion.div
          initial={{ opacity: 0.92 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.35, ease: 'easeOut' }}
          onAnimationComplete={onComplete}
          className="absolute inset-0"
          style={{ backgroundColor: theme.backgroundColor }}
        />
        {BUTTERFLY_WAVE.map((b) => (
          <motion.span
            key={b.id}
            initial={{ x: '-12vw', y: 0, opacity: 0, scale: 0.8 }}
            animate={{
              x: '115vw',
              y: b.yDrift,
              opacity: [0, 1, 1, 0],
              scale: [0.85, 1.15, 0.95],
            }}
            transition={{ duration: 1.35, delay: b.delay, ease: 'easeInOut' }}
            className="absolute left-0"
            style={{ top: `${b.top}%` }}
          >
            <ButterflyIcon
              size={b.size}
              color={b.id % 3 === 0 ? '#f5dc93' : b.id % 3 === 1 ? theme.primaryColor : theme.secondaryColor}
            />
          </motion.span>
        ))}
      </div>
    );
  }

  if (effect === 'orthodox-church') {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center overflow-hidden"
        style={{ perspective: '1400px' }}
        aria-hidden="true"
      >
        {/* Parting sanctuary panels */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: '-104%' }}
          transition={{ duration: 1.5, delay: 0.35, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={onComplete}
          className="absolute inset-y-0 left-0 w-1/2 border-r-2"
          style={{
            background: isDark
              ? `linear-gradient(135deg, ${theme.backgroundColor} 0%, ${theme.surfaceColor} 100%)`
              : `linear-gradient(135deg, #fffdf8 0%, ${theme.backgroundColor} 100%)`,
            borderColor: theme.primaryColor,
          }}
        />
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: '104%' }}
          transition={{ duration: 1.5, delay: 0.35, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-y-0 right-0 w-1/2 border-l-2"
          style={{
            background: isDark
              ? `linear-gradient(225deg, ${theme.backgroundColor} 0%, ${theme.surfaceColor} 100%)`
              : `linear-gradient(225deg, #fffdf8 0%, ${theme.backgroundColor} 100%)`,
            borderColor: theme.primaryColor,
          }}
        />

        {/* Ethiopian Orthodox Church with swinging sanctuary doors */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: [0.85, 1.03, 1.15], opacity: [0, 1, 0] }}
          transition={{ duration: 1.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex items-center justify-center"
        >
          <div
            className="absolute h-72 w-72 rounded-full blur-2xl"
            style={{ background: `radial-gradient(circle, ${theme.primaryColor}55 0%, transparent 70%)` }}
          />
          <div className="relative">
            <OrthodoxChurchSvg
              primaryColor={theme.primaryColor}
              secondaryColor={theme.secondaryColor}
            />
            {/* Animated swinging sanctuary doors positioned over the church archway */}
            <div
              className="absolute left-1/2 -translate-x-1/2 bottom-[13%] w-[16%] h-[34%] flex overflow-hidden rounded-t-full"
              style={{ perspective: '600px' }}
            >
              <motion.div
                initial={{ rotateY: 0 }}
                animate={{ rotateY: -108 }}
                transition={{ duration: 1.05, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
                className="w-1/2 h-full origin-left border-r"
                style={{
                  backgroundColor: theme.secondaryColor,
                  borderColor: theme.primaryColor,
                }}
              />
              <motion.div
                initial={{ rotateY: 0 }}
                animate={{ rotateY: 108 }}
                transition={{ duration: 1.05, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
                className="w-1/2 h-full origin-right border-l"
                style={{
                  backgroundColor: theme.secondaryColor,
                  borderColor: theme.primaryColor,
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (effect === 'sacred-cross') {
    return (
      <div
        className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        {/* Parting sanctuary panels */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: '-104%' }}
          transition={{ duration: 1.45, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={onComplete}
          className="absolute inset-y-0 left-0 w-1/2 border-r-2"
          style={{
            background: isDark
              ? `linear-gradient(135deg, ${theme.backgroundColor} 0%, ${theme.surfaceColor} 100%)`
              : `linear-gradient(135deg, #fffdf8 0%, ${theme.backgroundColor} 100%)`,
            borderColor: theme.primaryColor,
          }}
        />
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: '104%' }}
          transition={{ duration: 1.45, delay: 0.25, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-y-0 right-0 w-1/2 border-l-2"
          style={{
            background: isDark
              ? `linear-gradient(225deg, ${theme.backgroundColor} 0%, ${theme.surfaceColor} 100%)`
              : `linear-gradient(225deg, #fffdf8 0%, ${theme.backgroundColor} 100%)`,
            borderColor: theme.primaryColor,
          }}
        />

        {/* Radiant golden blessing glow + Ornate Ethiopian Cross */}
        <motion.div
          initial={{ scale: 0.72, opacity: 0 }}
          animate={{ scale: [0.75, 1.08, 1.25], opacity: [0, 1, 0] }}
          transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex items-center justify-center"
        >
          <div
            className="absolute h-64 w-64 rounded-full blur-2xl"
            style={{ background: `radial-gradient(circle, ${theme.primaryColor}55 0%, transparent 70%)` }}
          />
          <SacredCrossSvg
            primaryColor={theme.primaryColor}
            secondaryColor={theme.secondaryColor}
          />
        </motion.div>
      </div>
    );
  }

  // Default: 'curtain-reveal' — Realistic pleated theater curtains with top valance & tie-back glow
  const curtainShadow = isDark ? 'rgba(0,0,0,0.68)' : 'rgba(28,12,16,0.42)';
  const velvetBase = isDark ? theme.surfaceColor : '#6e1c2a';
  const velvetDeep = isDark ? theme.backgroundColor : '#450e18';
  const velvetSheen = isDark ? `${theme.primaryColor}35` : '#94293b';

  const realisticPleats = `repeating-linear-gradient(
    90deg,
    ${velvetDeep} 0px,
    ${velvetBase} 18px,
    ${velvetSheen} 28px,
    ${velvetBase} 38px,
    ${curtainShadow} 52px
  )`;

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
      {/* Center stage spotlight glow shining through as curtains part */}
      <motion.div
        initial={{ opacity: 0.85, scale: 0.7 }}
        animate={{ opacity: 0, scale: 1.45 }}
        transition={{ duration: 1.45, ease: 'easeOut' }}
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${theme.primaryColor}45 0%, transparent 65%)`,
        }}
      />

      {/* Left realistic pleated velvet curtain */}
      <motion.div
        initial={{ x: '0%', scaleX: 1 }}
        animate={{ x: '-96%', scaleX: 0.72 }}
        transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
        onAnimationComplete={onComplete}
        className="absolute inset-y-0 left-0 w-1/2 origin-left overflow-hidden"
        style={{
          backgroundImage: realisticPleats,
          borderRight: `4px solid ${theme.primaryColor}`,
          boxShadow: `16px 0 48px rgba(0,0,0,0.55), inset -24px 0 40px rgba(0,0,0,0.38)`,
        }}
      >
        {/* Vertical ambient fold shading */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.38) 0%, transparent 28%, rgba(0,0,0,0.32) 100%)',
          }}
        />
        {/* Golden tie-back cord accent */}
        <div
          className="absolute top-[56%] left-0 right-0 h-3 opacity-85 shadow-md"
          style={{
            background: `linear-gradient(90deg, ${theme.primaryColor} 0%, #f5dc93 50%, ${theme.primaryColor} 100%)`,
          }}
        />
      </motion.div>

      {/* Right realistic pleated velvet curtain */}
      <motion.div
        initial={{ x: '0%', scaleX: 1 }}
        animate={{ x: '96%', scaleX: 0.72 }}
        transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-y-0 right-0 w-1/2 origin-right overflow-hidden"
        style={{
          backgroundImage: realisticPleats,
          borderLeft: `4px solid ${theme.primaryColor}`,
          boxShadow: `-16px 0 48px rgba(0,0,0,0.55), inset 24px 0 40px rgba(0,0,0,0.38)`,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.38) 0%, transparent 28%, rgba(0,0,0,0.32) 100%)',
          }}
        />
        <div
          className="absolute top-[56%] left-0 right-0 h-3 opacity-85 shadow-md"
          style={{
            background: `linear-gradient(90deg, ${theme.primaryColor} 0%, #f5dc93 50%, ${theme.primaryColor} 100%)`,
          }}
        />
      </motion.div>

      {/* Top theater valance / pelmet drape with gold trim */}
      <motion.div
        initial={{ y: 0, opacity: 1 }}
        animate={{ y: '-105%', opacity: 0 }}
        transition={{ duration: 1.15, delay: 0.25, ease: [0.65, 0, 0.35, 1] }}
        className="absolute top-0 inset-x-0 h-12 sm:h-16 shadow-xl"
        style={{
          backgroundImage: realisticPleats,
          borderBottom: `3px solid ${theme.primaryColor}`,
        }}
      />
    </div>
  );
}
