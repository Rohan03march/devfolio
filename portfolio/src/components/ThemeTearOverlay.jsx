import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Fallback radial circle expansion from the theme toggle button
 * for browsers without document.startViewTransition.
 */
const ThemeTearOverlay = ({ tearState }) => {
  const isActive = Boolean(tearState);
  const bg = tearState?.toTheme === 'light' ? '#f6f4ef' : '#0c0c0e';
  const x = tearState?.x ?? 0;
  const y = tearState?.y ?? 0;
  const maxR = tearState?.maxRadius ?? 2000;

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          key={tearState.id}
          initial={{ clipPath: `circle(0px at ${x}px ${y}px)`, opacity: 0.96 }}
          animate={{ clipPath: `circle(${maxR}px at ${x}px ${y}px)`, opacity: [0.96, 0.96, 0] }}
          transition={{ duration: 0.65, times: [0, 0.55, 1], ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            pointerEvents: 'none',
            background: bg,
          }}
        />
      )}
    </AnimatePresence>
  );
};

export default ThemeTearOverlay;
