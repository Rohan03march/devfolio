import React from 'react';
import { motion } from 'framer-motion';

/* Sleek Editorial Miniature Tower Crane */
export const MiniatureCrane = ({ style = {} }) => (
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: 0.1 }}
    style={{
      position: 'absolute',
      top: '-58px',
      right: '-14px',
      width: '170px',
      height: '110px',
      pointerEvents: 'none',
      zIndex: 10,
      color: 'var(--text-primary)',
      ...style,
    }}
  >
    <svg viewBox="0 0 180 120" width="100%" height="100%" fill="none">
      {/* Vertical Mast */}
      <line x1="145" y1="115" x2="145" y2="20" stroke="currentColor" strokeOpacity="0.85" strokeWidth="2.8" />
      <line x1="153" y1="115" x2="153" y2="20" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.8" />
      <path d="M145 95 L153 85 M145 75 L153 65 M145 55 L153 45 M145 35 L153 25" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.4" />

      {/* Horizontal Jib Arm */}
      <line x1="18" y1="24" x2="170" y2="24" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
      {/* Support Cables */}
      <line x1="149" y1="10" x2="38" y2="24" stroke="#e06c48" strokeWidth="1.6" />
      <line x1="149" y1="10" x2="168" y2="24" stroke="#e06c48" strokeWidth="1.6" />
      <line x1="149" y1="24" x2="149" y2="8" stroke="#ff7854" strokeWidth="2.8" strokeLinecap="round" />
      {/* Counterweight */}
      <rect x="158" y="25" width="14" height="9" rx="2" fill="#e06c48" />
      {/* Beacon Light */}
      <motion.circle
        cx="149"
        cy="7"
        r="2.8"
        fill="#ff7854"
        animate={{ opacity: [1, 0.25, 1] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      />

      {/* Animated Trolley + Cable + Hook */}
      <motion.g
        animate={{ x: [0, -52, -16, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="92" y="22" width="14" height="5" rx="1.5" fill="#ff7854" />
        <motion.line
          x1="99"
          y1="27"
          x2="99"
          y2="58"
          stroke="currentColor"
          strokeOpacity="0.85"
          strokeWidth="1.6"
          strokeDasharray="2 2"
          animate={{ y2: [52, 66, 48, 52] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M96 58 Q99 64 103 59"
          stroke="#ff7854"
          strokeWidth="2.2"
          strokeLinecap="round"
          animate={{ y: [-6, 8, -10, -6] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.g>
    </svg>
  </motion.div>
);

/* Miniature Ladder + Tiny Builder */
export const MiniatureLadderBuilder = ({ style = {} }) => (
  <motion.div
    initial={{ opacity: 0, x: -16 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, delay: 0.3 }}
    style={{
      position: 'absolute',
      bottom: '16px',
      left: '-24px',
      width: '56px',
      height: '110px',
      pointerEvents: 'none',
      zIndex: 10,
      color: 'var(--text-primary)',
      ...style,
    }}
  >
    <svg viewBox="0 0 60 115" width="100%" height="100%" fill="none">
      <g transform="rotate(10 30 90)">
        <line x1="16" y1="12" x2="16" y2="108" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="34" y1="12" x2="34" y2="108" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2.6" strokeLinecap="round" />
        {[24, 40, 56, 72, 88, 100].map((y) => (
          <line key={y} x1="16" y1={y} x2="34" y2={y} stroke="currentColor" strokeOpacity="0.65" strokeWidth="2" />
        ))}
      </g>

      <motion.g
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M22 33 C22 28 32 28 32 33 Z" fill="#ff7854" />
        <line x1="20" y1="33" x2="34" y2="33" stroke="#ff7854" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="27" cy="36" r="3.2" fill="currentColor" />
        <rect x="23.5" y="40" width="7" height="11" rx="2.5" fill="#e06c48" />
        <motion.line
          x1="30"
          y1="43"
          x2="42"
          y2="39"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          animate={{ y2: [39, 35, 39] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <line x1="25" y1="51" x2="23" y2="62" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="29" y1="51" x2="31" y2="60" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </motion.g>
    </svg>
  </motion.div>
);

/* Tiny Builder + Safety Cone */
export const MiniatureFloorBuilder = ({ style = {} }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, delay: 0.4 }}
    style={{
      position: 'absolute',
      bottom: '-18px',
      right: '14px',
      width: '54px',
      height: '46px',
      pointerEvents: 'none',
      zIndex: 10,
      color: 'var(--text-primary)',
      ...style,
    }}
  >
    <svg viewBox="0 0 60 50" width="100%" height="100%" fill="none">
      <polygon points="46,44 50,32 54,44" fill="#ff7854" />
      <line x1="44" y1="44" x2="56" y2="44" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <motion.g
        animate={{ x: [0, -3, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M16 14 C16 9 26 9 26 14 Z" fill="#ff7854" />
        <line x1="14" y1="14" x2="28" y2="14" stroke="#ff7854" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="21" cy="17.5" r="3.2" fill="currentColor" />
        <rect x="17.5" y="21.5" width="7" height="11" rx="2.5" fill="#e06c48" />
        <line x1="19" y1="32.5" x2="18" y2="44" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="23" y1="32.5" x2="25" y2="44" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="24" y1="24" x2="33" y2="19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </motion.g>
    </svg>
  </motion.div>
);

/* Miniature Construction Truck / Car driving smoothly back and forth */
export const MiniatureDumpTruck = ({ style = {}, travel = 140 }) => (
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    style={{
      position: 'relative',
      width: '86px',
      height: '44px',
      pointerEvents: 'none',
      zIndex: 10,
      color: 'var(--text-primary)',
      ...style,
    }}
  >
    <motion.div
      animate={{ x: [0, travel, 0] }}
      transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      style={{ width: '100%', height: '100%' }}
    >
      <svg viewBox="0 0 92 48" width="100%" height="100%" fill="none">
        {/* Tiny Payload Blocks in Truck Bed */}
        <rect x="12" y="13" width="10" height="8" rx="1.5" fill="currentColor" fillOpacity="0.85" />
        <rect x="24" y="15" width="9" height="6" rx="1.5" fill="#ff7854" />
        {/* Dump Bed */}
        <path d="M8 19 H46 L42 32 H10 Z" fill="#e06c48" />
        {/* Cab */}
        <path d="M48 18 H64 L72 25 V32 H48 Z" fill="currentColor" />
        {/* Cab Window */}
        <path d="M52 20 H62 L67 25 H52 Z" fill="#e06c48" fillOpacity="0.85" />
        {/* Roof Beacon */}
        <motion.circle
          cx="56"
          cy="15.5"
          r="2.2"
          fill="#ff7854"
          animate={{ opacity: [1, 0.25, 1] }}
          transition={{ duration: 0.9, repeat: Infinity }}
        />
        {/* Chassis */}
        <rect x="10" y="32" width="64" height="3.5" rx="1.5" fill="currentColor" fillOpacity="0.65" />
        {/* Wheels */}
        <circle cx="21" cy="37" r="5.5" fill="#18181c" stroke="currentColor" strokeWidth="2" />
        <circle cx="58" cy="37" r="5.5" fill="#18181c" stroke="currentColor" strokeWidth="2" />
        <circle cx="21" cy="37" r="1.8" fill="#ff7854" />
        <circle cx="58" cy="37" r="1.8" fill="#ff7854" />
      </svg>
    </motion.div>
  </motion.div>
);

/* Miniature Road Barrier + Blinking Light */
export const MiniatureBarrier = ({ style = {} }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    style={{
      position: 'absolute',
      width: '74px',
      height: '44px',
      pointerEvents: 'none',
      zIndex: 10,
      color: 'var(--text-primary)',
      ...style,
    }}
  >
    <svg viewBox="0 0 80 48" width="100%" height="100%" fill="none">
      {/* Legs */}
      <line x1="16" y1="22" x2="12" y2="44" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="60" y1="22" x2="64" y2="44" stroke="currentColor" strokeOpacity="0.8" strokeWidth="2.6" strokeLinecap="round" />
      {/* Barrier Board */}
      <rect x="8" y="16" width="60" height="10" rx="2" fill="#e06c48" />
      <path d="M18 16 L12 26 M32 16 L26 26 M46 16 L40 26 M60 16 L54 26" stroke="#f6f4ef" strokeWidth="3.5" />
      {/* Blinking Warning Light */}
      <motion.circle
        cx="38"
        cy="12"
        r="3"
        fill="#ff7854"
        animate={{ opacity: [1, 0.2, 1] }}
        transition={{ duration: 1.1, repeat: Infinity }}
      />
    </svg>
  </motion.div>
);
